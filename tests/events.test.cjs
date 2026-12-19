const {openProfile,completeSecurity,reload}=require('./helpers.cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs');
const path = require('node:path');
const url = pathToFileURL(path.resolve('index.html')).href;
const chrome = process.env.CHROME_PATH || (process.platform === 'win32' && ['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync));
async function setup(t, workers = false) {
  const browser = await chromium.launch(chrome ? { executablePath:chrome, headless:true } : { headless:true });
  t.after(() => browser.close());
  const context = await browser.newContext({offline:true}); const page = await context.newPage();
  await page.goto(url); await openProfile(page); await page.fill('#profile-form [name=name]','Профиль');
  await page.check('[name=regimes][value="УСН"]'); await page.check('[name=regimes][value="АУСН"]');
  if (workers) await page.check('#profile-form [name=employees]');
  await page.click('#profile-form button:not([type])'); await page.selectOption('#period','all');
  return page;
}
const stored = page => page.evaluate(() => JSON.parse(JSON.stringify(state)).profiles[0]);
const submit = page => page.click('#event-form button:not([type])');
const card = (page,title) => page.locator('#events article.event').filter({has:page.locator('h3', {hasText:title})});
const open = (page,title) => card(page,title).locator('[data-event]').click();

test('пользовательский платёж: проверка полей, статусов, даты, применимости и удаления', async t => {
  const page = await setup(t);
  await page.click('#add-event'); await submit(page);
  assert.equal(await page.locator('#event-dialog').evaluate(e=>e.open), true);
  await page.fill('#event-form [name=title]','Платёж тест');
  await page.fill('#event-form [name=date]',''); await submit(page);
  assert.equal(await page.locator('#event-dialog').evaluate(e=>e.open), true);
  await page.fill('#event-form [name=date]','2027-01-12');
  await page.selectOption('#event-form [name=type]','payment');
  await page.fill('#event-form [name=amount]','0'); await submit(page);
  assert.equal((await stored(page)).custom[0].amount,'0');
  await open(page,'Платёж тест'); assert.equal(await page.locator('#event-form [name=type]').isDisabled(),true);
  for (const status of ['in-progress','review','sent','rework','unpaid']) {
    await page.selectOption('#event-form [name=status]',status); await submit(page);
    assert.equal((await stored(page)).custom[0].status,status);
    await open(page,'Платёж тест');
  }
  await page.selectOption('#event-form [name=status]','paid');
  assert.match(await page.locator('#event-form [name=completed]').inputValue(), /^\d{4}-\d{2}-\d{2}$/);
  await page.fill('#event-form [name=completed]','2027-01-10'); await submit(page);
  await reload(page); await page.selectOption('#period','all');
  await card(page,'Платёж тест').getByRole('button',{name:'Скрыть как неприменимое'}).click();
  assert.equal(await card(page,'Платёж тест').count(),0);
  await page.selectOption('#status-filter','all'); assert.equal(await card(page,'Платёж тест').count(),1);
  let event=(await stored(page)).custom[0]; assert.equal(event.status,'not-applicable'); assert.equal(event.previousStatus,'paid'); assert.equal(event.previousCompleted,'2027-01-10');
  await page.selectOption('#status-filter','not-applicable'); assert.equal(await card(page,'Платёж тест').count(),1);
  await card(page,'Платёж тест').getByRole('button',{name:'Вернуть в список'}).click();
  event=(await stored(page)).custom[0]; assert.equal(event.status,'paid'); assert.equal(event.completed,'2027-01-10');
  await page.selectOption('#status-filter','all'); await open(page,'Платёж тест');
  await page.selectOption('#event-form [name=status]','sent'); page.once('dialog',d=>d.dismiss()); await submit(page);
  assert.equal((await stored(page)).custom[0].status,'paid');
  page.once('dialog',d=>d.accept()); await submit(page);
  assert.equal((await stored(page)).custom[0].completed,'');
  await open(page,'Платёж тест'); await page.selectOption('#event-form [name=status]','paid');
  await page.fill('#event-form [name=completed]',''); await page.fill('#event-form [name=amount]',''); await submit(page);
  event=(await stored(page)).custom[0]; assert.equal(event.status,'paid'); assert.equal(event.completed,''); assert.equal(event.amount,'');
  await open(page,'Платёж тест'); page.once('dialog',d=>d.dismiss()); await page.click('#delete-event'); assert.equal((await stored(page)).custom.length,1);
  page.once('dialog',d=>d.accept()); await page.click('#delete-event'); assert.equal((await stored(page)).custom.length,0);
});

test('встроенные события: ограничения профиля, неизменяемые поля и сохранение отметок', async t => {
  const page=await setup(t,true); const ausn='Внести в личный кабинет данные о доходах';
  const staff='подраздел 1.2 формы ЕФС-1';
  assert.equal(await card(page,ausn).count(),1); assert.equal(await card(page,staff).count(),0);
  await open(page,ausn);
  for(const name of ['title','type','date','description']) assert.equal(await page.locator(`#event-form [name=${name}]`).isDisabled(),true);
  assert.equal(await page.locator('#delete-event').isHidden(),true);
  await page.selectOption('#event-form [name=status]','review'); await submit(page);
  await page.click('#edit-profile'); await page.uncheck('[name=regimes][value="АУСН"]'); await page.uncheck('[name=employees]'); await page.click('#profile-form button:not([type])');
  assert.equal(await card(page,ausn).count(),0); assert.equal(await card(page,staff).count(),0);
  await page.click('#edit-profile'); await page.check('[name=regimes][value="АУСН"]'); await page.check('[name=employees]'); await page.click('#profile-form button:not([type])');
  await open(page,ausn); assert.equal(await page.locator('#event-form [name=status]').inputValue(),'review');
  await page.selectOption('#event-form [name=status]','completed'); await page.fill('#event-form [name=completed]','2027-01-11'); await submit(page);
  await card(page,ausn).locator('[data-applicability]').click(); assert.equal(await card(page,ausn).count(),0); await reload(page); await page.selectOption('#period','all');
  assert.equal(await card(page,ausn).count(),0); await page.selectOption('#status-filter','not-applicable');
  await card(page,ausn).locator('[data-applicability]').click(); await page.selectOption('#status-filter','all'); await open(page,ausn);
  assert.equal(await page.locator('#event-form [name=status]').inputValue(),'completed'); assert.equal(await page.locator('#event-form [name=completed]').inputValue(),'2027-01-11');
  await page.selectOption('#status-filter','applicable');
  await page.selectOption('#event-form [name=status]','not-applicable'); await submit(page);
  assert.equal(await card(page,ausn).count(),0); await page.selectOption('#status-filter','not-applicable');
  await open(page,ausn); await page.click('#restore-status'); await submit(page);
  assert.equal((await stored(page)).edits['cal27-0001'].status,'completed');
  assert.equal((await stored(page)).edits['cal27-0001'].completed,'2027-01-11');
});

test('отчётность и встроенный платёж сохраняют редактируемые данные', async t => {
  const page=await setup(t); await page.click('#add-event');
  await page.fill('#event-form [name=title]','Отчёт пользователя'); await page.fill('#event-form [name=date]','2027-01-18'); await submit(page);
  for(const status of ['in-progress','review','sent','rework','not-started']) {
    await open(page,'Отчёт пользователя'); await page.selectOption('#event-form [name=status]',status); await submit(page);
    assert.equal((await stored(page)).custom[0].status,status);
  }
  await open(page,'Отчёт пользователя'); await page.fill('#event-form [name=title]','Изменённый отчёт'); await page.fill('#event-form [name=description]','Комментарий'); await submit(page);
  assert.equal((await stored(page)).custom[0].description,'Комментарий');
  const payment='налог АУСН за декабрь 2026 г'; await open(page,payment);
  await page.fill('#event-form [name=amount]','-1'); await submit(page);
  assert.equal(await page.locator('#event-dialog').evaluate(e=>e.open),true);
  await page.fill('#event-form [name=amount]','0'); await submit(page);
  await reload(page); await page.selectOption('#period','all'); await open(page,payment);
  assert.equal(await page.locator('#event-form [name=amount]').inputValue(),'0');
});

test('НДС и акцизы отбираются по профилю и сохраняются после перезагрузки', async t => {
  const page=await setup(t); const vat='декларацию по НДС', excise='Акцизы при импорте', joint='декларацию по косвенным налогам', exempt='журнал учета счетов-фактур';
  assert.equal(await card(page,vat).count(),1); assert.equal(await card(page,excise).count(),1);
  await open(page,vat); await page.selectOption('#event-form [name=status]','review'); await submit(page);
  await page.click('#edit-profile'); await page.selectOption('#profile-form [name=vat]','no'); await page.selectOption('#profile-form [name=excise]','yes'); await page.click('#profile-form button:not([type])');
  assert.equal(await card(page,vat).count(),0); assert.equal(await card(page,excise).count(),1); assert.equal(await card(page,joint).count(),1); assert.equal(await card(page,exempt).count(),1);
  await reload(page); await page.selectOption('#period','all');
  assert.equal(await card(page,vat).count(),0); assert.equal((await stored(page)).vat,false); assert.equal((await stored(page)).excise,true);
  await page.click('#edit-profile'); assert.equal(await page.locator('#profile-form [name=vat]').inputValue(),'no'); await page.selectOption('#profile-form [name=excise]','no'); await page.click('#profile-form button:not([type])');
  assert.equal(await card(page,vat).count(),0); assert.equal(await card(page,excise).count(),0); assert.equal(await card(page,joint).count(),0); assert.equal(await card(page,exempt).count(),1);
  await page.click('#edit-profile'); await page.selectOption('#profile-form [name=vat]','yes'); await page.click('#profile-form button:not([type])');
  assert.equal(await card(page,vat).count(),1); assert.equal(await card(page,joint).count(),1); assert.equal(await card(page,excise).count(),0);
  await open(page,vat); assert.equal(await page.locator('#event-form [name=status]').inputValue(),'review');
});

test('налоги профиля скрывают водный налог и сохраняются независимо', async t => {
  const page=await setup(t); const report='декларацию по водному налогу', payment='водный налог за 4 квартал', mineralReport='декларацию по НДПИ', mineralPayment='НДПИ за декабрь 2026 г', trade='торговый сбор за 4 квартал';
  assert.equal(await card(page,report).count(),1); assert.equal(await card(page,payment).count(),1); assert.equal(await card(page,mineralReport).count(),1); assert.equal(await card(page,mineralPayment).count(),2); assert.equal(await card(page,trade).count(),1);
  await open(page,report); await page.selectOption('#event-form [name=status]','review'); await submit(page);
  await page.click('#edit-profile');
  for(const key of ['waterTax','landTax','transportTax','propertyTax','mineralTax','tradeLevy']) await page.selectOption(`#profile-form [name=${key}]`,'no');
  await page.click('#profile-form button:not([type])');
  assert.equal(await card(page,report).count(),0); assert.equal(await card(page,payment).count(),0); assert.equal(await card(page,mineralReport).count(),0); assert.equal(await card(page,mineralPayment).count(),0); assert.equal(await card(page,trade).count(),0);
  assert.equal(await card(page,'декларацию по НДС').count(),1);
  await reload(page); await page.selectOption('#period','all');
  assert.equal(await card(page,report).count(),0);
  await page.click('#edit-profile');
  for(const key of ['waterTax','landTax','transportTax','propertyTax','mineralTax','tradeLevy']) assert.equal(await page.locator(`#profile-form [name=${key}]`).inputValue(),'no');
  await page.selectOption('#profile-form [name=waterTax]','yes'); await page.selectOption('#profile-form [name=mineralTax]','yes'); await page.selectOption('#profile-form [name=tradeLevy]','yes'); await page.click('#profile-form button:not([type])');
  assert.equal(await card(page,report).count(),1); assert.equal(await card(page,payment).count(),1); assert.equal(await card(page,mineralReport).count(),1); assert.equal(await card(page,mineralPayment).count(),2); assert.equal(await card(page,trade).count(),1);
  await open(page,report); assert.equal(await page.locator('#event-form [name=status]').inputValue(),'review'); await page.click('#event-dialog [data-close]');
  await openProfile(page); await page.fill('#profile-form [name=name]','Второй'); await page.check('[name=regimes][value="УСН"]'); await page.selectOption('#profile-form [name=waterTax]','no'); await page.click('#profile-form button:not([type])');
  assert.equal(await card(page,report).count(),0);
  const data=await page.evaluate(()=>JSON.parse(JSON.stringify(state)));
  assert.equal(data.profiles[0].waterTax,true); assert.equal(data.profiles[1].waterTax,false);
  await page.selectOption('#profile',data.profiles[0].id); assert.equal(await card(page,report).count(),1);
});

test('при АУСН плановые персонифицированные сведения и ЕФС-1 скрыты, кадровая подсказка доступна', async t => {
  const page=await setup(t,true);
  const personal='персонифицированные сведения', injury='ЕФС-1 с разделом 2', staff='подраздел 1.2 формы ЕФС-1', excluded=[personal,injury,staff,'РСВ за 2026','налог на прибыль за 1 квартал','страховые взносы по единому тарифу','налог на профессиональный доход'];
  assert.equal(await card(page,'страховые взносы на травматизм в СФР').count(),1);
  for(const title of excluded) assert.equal(await card(page,title).count(),0);
  assert.equal(await page.locator('#hints').getByText('Кадровые сведения по форме ЕФС-1').count(),1);
  await page.click('#edit-profile'); await page.uncheck('[name=regimes][value="АУСН"]'); await page.click('#profile-form button:not([type])');
  for(const title of excluded) assert.equal(await card(page,title).count(),1);
  await open(page,staff); await page.selectOption('#event-form [name=status]','review'); await submit(page);
  await page.click('#edit-profile'); await page.check('[name=regimes][value="АУСН"]'); await page.click('#profile-form button:not([type])');
  await reload(page); await page.selectOption('#period','all');
  for(const title of excluded) assert.equal(await card(page,title).count(),0);
  await page.click('#edit-profile'); await page.uncheck('[name=regimes][value="АУСН"]'); await page.click('#profile-form button:not([type])');
  await open(page,staff); assert.equal(await page.locator('#event-form [name=status]').inputValue(),'review');
});
