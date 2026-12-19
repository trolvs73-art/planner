const {test}=require('node:test');const assert=require('node:assert/strict');const {chromium}=require('playwright');const {pathToFileURL}=require('node:url');const path=require('node:path');const fs=require('node:fs');
const chrome=process.env.CHROME_PATH||(process.platform==='win32'&&['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync));
const url=pathToFileURL(path.resolve('index.html')).href;
async function setup(t,init){const browser=await chromium.launch(chrome?{executablePath:chrome,headless:true}:{headless:true});t.after(()=>browser.close());const context=await browser.newContext({offline:true,acceptDownloads:true});if(init)await context.addInitScript(init);const page=await context.newPage();await page.goto(url);return page}
const data={version:1,active:'p2',profiles:[{id:'p1',name:'Первый',entity:'ip',regimes:['УСН','АУСН'],employees:true,vat:false,tradeLevy:false,custom:[{id:'e1',title:'Свой платёж',date:'2027-01-20',type:'payment',description:'Комментарий',status:'not-applicable',completed:'',amount:'0',previousStatus:'paid',previousCompleted:'2027-01-18'}],edits:{'cal27-0015':{status:'not-applicable',completed:'',amount:'12.34',previousStatus:'paid',previousCompleted:'2027-01-19'}}},{id:'p2',name:'Второй',entity:'org',regimes:['ОСНО'],employees:false,custom:[],edits:{}}]};
async function download(page){const pending=page.waitForEvent('download');await page.click('#export');const item=await pending;return JSON.parse(await fs.promises.readFile(await item.path(),'utf8'))}
async function upload(page,content,answer){const messages=[];page.once('dialog',d=>{messages.push(d.message());return answer?d.accept():d.dismiss()});await page.locator('#import').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:Buffer.from(typeof content==='string'?content:JSON.stringify(content))});await page.waitForFunction(()=>document.querySelector('#import').value==='');return messages}
async function seed(page,value){await page.evaluate(v=>localStorage.setItem('tax-planner-v1',JSON.stringify(v)),value);await page.reload()}
async function stored(page){return page.evaluate(()=>localStorage.getItem('tax-planner-v1'))}

test('экспорт и восстановление всех профилей и отметок',async t=>{const page=await setup(t);await seed(page,data);const backup=await download(page);
 assert.equal(backup.format,'tax-planner-backup');assert.equal(backup.version,1);assert.equal(backup.data.profiles.length,2);assert.equal(backup.data.active,'p2');
 assert.equal(backup.data.profiles[0].custom[0].previousCompleted,'2027-01-18');assert.equal(backup.data.profiles[0].edits['cal27-0015'].amount,'12.34');assert.equal(backup.data.profiles[0].edits['cal27-0015'].previousStatus,'paid');
 assert.equal('title' in backup.data.profiles[0].edits['cal27-0015'],false);assert.equal('BUILTIN' in backup,false);
 await page.click('#edit-profile');await page.fill('#profile-form [name=name]','Изменён');await page.click('#profile-form button:not([type])');
 const messages=await upload(page,backup,true);assert.match(messages[0],/Заменить все текущие профили/);assert.deepEqual(JSON.parse(await stored(page)),data);
 await page.reload();assert.equal(await page.locator('#profile').inputValue(),'p2');await page.selectOption('#profile','p1');await page.selectOption('#period','all');await page.selectOption('#status-filter','not-applicable');
 assert.match(await page.locator('#events').innerText(),/Свой платёж/);await page.locator('#events article').filter({hasText:'Свой платёж'}).getByRole('button',{name:'Вернуть в список'}).click();await page.selectOption('#status-filter','all');await page.locator('#events article').filter({hasText:'Свой платёж'}).getByRole('button',{name:'Открыть'}).click();assert.equal(await page.locator('#event-form [name=status]').inputValue(),'paid');assert.equal(await page.locator('#event-form [name=completed]').inputValue(),'2027-01-18');
});

test('отмена и ошибочные копии не изменяют данные',async t=>{const page=await setup(t);await seed(page,data);const original=await stored(page);const backup=await download(page);
 let messages=await upload(page,backup,false);assert.match(messages[0],/Заменить/);assert.equal(await stored(page),original);
 const broken=JSON.parse(JSON.stringify(backup));broken.data.profiles[0].custom[0].date='2027-02-31';
 const badStatus=JSON.parse(JSON.stringify(backup));badStatus.data.profiles[0].custom[0].status='unknown';
 for(const value of ['{', {...backup,version:99}, {...backup,format:'unknown'}, {...backup,data:{...backup.data,profiles:[null]}},broken,badStatus]){messages=await upload(page,value,true);assert.match(messages[0],/Не удалось загрузить копию/);assert.equal(await stored(page),original)}
});

test('при ошибке записи прежняя копия в хранилище остаётся, данные текущего сеанса можно выгрузить',async t=>{const page=await setup(t,()=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(...args){if(window.blockWrites)throw new DOMException('full','QuotaExceededError');return original.apply(this,args)}});await seed(page,data);const original=await stored(page);const replacement=JSON.parse(JSON.stringify(data));replacement.profiles[1].name='Импортирован';const backup={format:'tax-planner-backup',version:1,data:replacement};
 await page.evaluate(()=>{window.blockWrites=true});await upload(page,backup,true);
 assert.equal(await page.locator('#storage-warning').isVisible(),true);assert.match(await page.locator('#storage-warning').innerText(),/Изменения не сохранены/);assert.equal(await stored(page),original);
 const exported=await download(page);assert.equal(exported.data.profiles[1].name,'Импортирован');await page.reload();assert.equal(await stored(page),original);
});

test('при недоступном хранилище можно экспортировать профиль текущего сеанса',async t=>{const page=await setup(t,()=>{Storage.prototype.getItem=function(){throw new DOMException('denied','SecurityError')}});assert.equal(await page.locator('#storage-warning').isVisible(),true);
 await page.click('#add-profile');await page.fill('#profile-form [name=name]','Сеанс');await page.check('[name=regimes][value="УСН"]');await page.click('#profile-form button:not([type])');const result=await download(page);assert.equal(result.data.profiles[0].name,'Сеанс');
});

test('предыдущий формат копии восстанавливает профиль с одним режимом',async t=>{const page=await setup(t);const legacy={version:1,active:'old',profiles:[{id:'old',name:'Старый',entity:'ip',regime:'УСН',employees:false,custom:[{id:'event',title:'Событие',date:'2027-01-10',type:'report',done:true,completed:'2027-01-09'}],edits:{}}]};
 await upload(page,legacy,true);const saved=JSON.parse(await stored(page));assert.deepEqual(saved.profiles[0].regimes,['УСН']);assert.equal(saved.profiles[0].custom[0].done,true);await page.reload();assert.equal(await page.locator('#profile').inputValue(),'old');
});


test('копия восстанавливает допустимые формы суммы и даты после 9999 года',async t=>{const page=await setup(t);await page.click('#add-profile');await page.fill('#profile-form [name=name]','Профиль');await page.check('[name=regimes][value="УСН"]');await page.click('#profile-form button:not([type])');
 for(const [title,date,amount] of [['Дальний платёж','10000-01-01','.5'],['Обычный платёж','2027-01-10','1e3'],['Нулевая сумма','2027-01-11','-0']]){await page.click('#add-event');await page.fill('#event-form [name=title]',title);await page.fill('#event-form [name=date]',date);await page.selectOption('#event-form [name=type]','payment');await page.fill('#event-form [name=amount]',amount);await page.click('#event-form button:not([type])')}
 await page.selectOption('#period','all');const names=await page.locator('#events h3').allTextContents();assert(names.indexOf('Обычный платёж')<names.indexOf('Дальний платёж'));assert.doesNotMatch(await page.locator('#overdue-events').innerText(),/Дальний платёж/);
 await page.selectOption('#period','custom');await page.fill('#period-start','2027-01-01');await page.fill('#period-end','10000-01-01');assert.equal(await page.locator('#period-error').isHidden(),true);assert.match(await page.locator('#events').innerText(),/Дальний платёж/);
 const backup=await download(page);await page.click('#edit-profile');await page.fill('#profile-form [name=name]','Изменён');await page.click('#profile-form button:not([type])');const message=await upload(page,backup,true);assert.match(message[0],/Заменить/);const result=JSON.parse(await stored(page));assert.equal(result.profiles[0].custom.find(e=>e.title==='Дальний платёж').date,'10000-01-01');assert.deepEqual(result.profiles[0].custom.map(e=>e.amount),['.5','1e3','-0']);
});
