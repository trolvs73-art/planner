const {openProfile,completeSecurity,reload}=require('./helpers.cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs');
const path = require('node:path');
const url = pathToFileURL(path.resolve('index.html')).href;
const chrome = process.env.CHROME_PATH || (process.platform === 'win32' && ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync));
async function start(options = {}) {
  const browser = await chromium.launch(chrome ? { executablePath: chrome, headless: true } : { headless: true });
  const context = await browser.newContext({ ...options, offline: true });
  return { browser, context, page: await context.newPage() };
}
async function create(page, name, entity, regimes, employees = false) {
  await openProfile(page);
  await page.fill('#profile-form [name=name]', name);
  await page.selectOption('#profile-form [name=entity]', entity);
  for (const regime of regimes) await page.check(`#profile-form [name=regimes][value="${regime}"]`);
  if (employees) await page.check('#profile-form [name=employees]');
  await page.click('#profile-form button[type=submit], #profile-form button:not([type])');
}
async function state(page) { return page.evaluate(() => JSON.parse(JSON.stringify(state))); }

test('профили с одинаковыми названиями сохраняются независимо и восстанавливаются', async t => {
  const {browser, context, page} = await start(); t.after(() => browser.close());
  await page.goto(url);
  await openProfile(page);
  await page.fill('#profile-form [name=name]', '   ');
  await page.click('#profile-form button:not([type])');
  assert.equal(await page.locator('#profile-dialog').evaluate(e => e.open), true);
  await page.fill('#profile-form [name=name]', 'Компания');
  await page.click('#profile-form button:not([type])');
  assert.equal(await page.locator('#regimes-error').isVisible(), true);
  await page.check('[name=regimes][value="УСН"]');
  await page.check('[name=regimes][value="АУСН"]');
  await page.check('[name=employees]');
  await page.click('#profile-form button:not([type])');
  let saved = await state(page); const first = saved.active;
  assert.deepEqual(saved.profiles[0].regimes, ['УСН','АУСН']);
  assert.equal(await page.locator('#hints').getByText('Подтверждение или корректировка сведений банка при АУСН').count(), 1);
  await page.click('#add-event');
  await page.fill('#event-form [name=title]', 'Событие первого профиля');
  await page.fill('#event-form [name=date]', '2027-01-12');
  await page.click('#event-form button:not([type])');
  await create(page, 'Компания', 'org', ['ОСНО','ПСН']);
  assert.equal((await state(page)).profiles[1].custom.length, 0);
  saved = await state(page); const second = saved.active;
  assert.notEqual(first, second); assert.equal(saved.profiles.length, 2);
  await page.click('#edit-profile');
  await page.fill('#profile-form [name=name]', 'Организация');
  await page.check('[name=employees]');
  await page.click('#profile-form button:not([type])');
  await reload(page);
  saved = await state(page);
  assert.equal(await page.locator('#profile').inputValue(), second);
  assert.equal(saved.profiles[0].name, 'Компания');
  assert.equal(saved.profiles[0].entity, 'ip');
  assert.equal(saved.profiles[0].custom[0].title, 'Событие первого профиля');
  assert.equal(saved.profiles[1].custom.length, 0);
  assert.equal(saved.profiles[1].name, 'Организация');
  assert.equal(saved.profiles[1].employees, true);
  await page.selectOption('#profile', first);
  await reload(page);
  assert.equal(await page.locator('#profile').inputValue(), first);
  await page.click('#edit-profile');
  page.once('dialog', d => d.dismiss());
  await page.click('#delete-profile');
  assert.equal((await state(page)).profiles.length, 2);
  page.once('dialog', d => d.accept());
  await page.click('#delete-profile');
  assert.equal((await state(page)).active, second);
  await page.click('#edit-profile'); page.once('dialog', d => d.accept());
  await page.click('#delete-profile');
  assert.equal(await page.locator('#empty').isVisible(), true);
  assert.equal((await state(page)).active, null);
  await context.close();
});

test('ошибка записи явно видна, а профиль доступен в текущем сеансе', async t => {
  const {browser, context, page} = await start({ viewport: {width: 390, height: 844} }); t.after(() => browser.close());
  await context.addInitScript(() => { Storage.prototype.setItem = function() { throw new DOMException('full', 'QuotaExceededError'); }; });
  await page.goto(url);
  await openProfile(page);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await page.click('#profile-dialog [data-close]');
  await create(page, 'ИП', 'ip', ['УСН']);
  assert.equal(await page.locator('#storage-warning').isVisible(), true);
  assert.equal(await page.locator('#profile option').count(), 1);
  assert.equal(await page.locator('#app').isVisible(), true);
});

test('старый профиль с одним режимом открывается и сохраняется с теми же данными', async t => {
  const {browser, page} = await start(); t.after(() => browser.close());
  await page.goto(url);
  await page.evaluate(() => localStorage.setItem('tax-planner-v1', JSON.stringify({version:1,active:'old',profiles:[{id:'old',name:'ИП',entity:'ip',regime:'АУСН',employees:false,custom:[{id:'event',title:'Своя задача',date:'2027-01-10',type:'other'}],edits:{}}]})));
  await reload(page); await page.click('#edit-profile');
  assert.equal(await page.locator('[name=regimes][value="АУСН"]').isChecked(), true);
  await page.check('[name=regimes][value="ПСН"]');
  await page.click('#profile-form button:not([type])');
  const saved = await state(page);
  assert.deepEqual(saved.profiles[0].regimes, ['ПСН','АУСН']);
  assert.equal(saved.profiles[0].custom[0].title, 'Своя задача');
});


test('недоступность чтения хранилища не скрывает предупреждение', async t => {
  const {browser, context, page} = await start(); t.after(() => browser.close());
  await context.addInitScript(() => { Storage.prototype.getItem = function() { throw new DOMException('denied', 'SecurityError'); }; });
  await page.goto(url);
  assert.equal(await page.locator('#storage-warning').isVisible(), true);
  await create(page, 'Профиль', 'ip', ['УСН']);
  assert.equal(await page.locator('#storage-warning').isVisible(), true);
});
