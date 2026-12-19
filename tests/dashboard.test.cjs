const {test}=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path'); const fs=require('node:fs');
const chrome=process.env.CHROME_PATH||(process.platform==='win32'&&['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync));
const url=pathToFileURL(path.resolve('index.html')).href;
async function setup(t){
 const browser=await chromium.launch(chrome?{executablePath:chrome,headless:true}:{headless:true});t.after(()=>browser.close());
 const ctx=await browser.newContext({offline:true});await ctx.addInitScript(()=>{const RealDate=Date,originalInterval=window.setInterval;window.setInterval=(fn,delay,...args)=>{if(delay===60000)window.testMinute=fn;return originalInterval(fn,delay,...args)};window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[2027,0,15,12]));}static now(){return new RealDate(2027,0,15,12).getTime()}}});
 const page=await ctx.newPage();await page.goto(url);
 await page.evaluate(()=>{const edits=Object.fromEntries(BUILTIN.map(e=>[e.id,{status:'not-applicable'}]));const custom=[
 {id:'old',title:'Старое событие',date:'2026-12-01',type:'other',status:'not-started'},
 {id:'today-open',title:'Начало отсчёта',date:'2027-01-15',type:'report',status:'not-started'},
 {id:'today',title:'Сегодня',date:'2027-01-15',type:'payment',status:'paid',amount:'10.20'},
 {id:'near',title:'Завтра',date:'2027-01-16',type:'payment',status:'unpaid',amount:'3.05'},
 {id:'edge',title:'Седьмой день',date:'2027-01-22',type:'payment',status:'unpaid',amount:'0'},
 {id:'lateedge',title:'Восьмой день',date:'2027-01-23',type:'payment',status:'unpaid',amount:''},
 {id:'future',title:'Своя задача в феврале',date:'2027-02-03',type:'other',status:'not-started'},
 {id:'hidden',title:'Не применяется',date:'2027-01-16',type:'payment',status:'not-applicable',amount:'999'},
 {id:'done',title:'Завершено',date:'2027-01-16',type:'report',status:'completed'}];
 localStorage.setItem('tax-planner-v1',JSON.stringify({version:1,active:'p',profiles:[{id:'p',name:'Тест',entity:'ip',regimes:['УСН'],employees:true,custom,edits}]}))});
 await page.reload();return page;
}
async function custom(page,start,end){await page.selectOption('#period','custom');await page.fill('#period-start',start);await page.fill('#period-end',end)}

test('период по умолчанию следует границам кварталов',async t=>{const p=await setup(t);
 const cases=await p.evaluate(()=>{const Original=Date;return [[2026,11,18],[2027,0,1],[2027,2,31],[2027,3,1]].map(([y,m,d])=>{window.Date=class extends Original{constructor(...a){super(...(a.length?a:[y,m,d,12]))}};const r=rolling();window.Date=Original;return r})});
 assert.deepEqual(cases,[{start:'2026-12-01',end:'2027-03-31'},{start:'2027-01-01',end:'2027-06-30'},{start:'2027-03-01',end:'2027-06-30'},{start:'2027-04-01',end:'2027-09-30'}]);
});

test('напоминания независимы от периода и фильтров, сумма учитывает оплаченные и пустые значения',async t=>{const p=await setup(t);
 await custom(p,'2027-01-01','2027-01-31');
 assert.equal(await p.locator('#soon-count').innerText(),'3'); assert.equal(await p.locator('#overdue').innerText(),'1');
 assert.match(await p.locator('#soon-events').innerText(),/Начало отсчёта/);assert.match(await p.locator('#soon-events').innerText(),/Завтра/);assert.match(await p.locator('#soon-events').innerText(),/Седьмой день/);
 assert.doesNotMatch(await p.locator('#soon-events').innerText(),/Сегодня|Восьмой день|Завершено|Не применяется/);
 assert.match(await p.locator('#overdue-events').innerText(),/Старое событие/);
 assert.match((await p.locator('#total').innerText()).replace(/\s/g,''),/13,25/); assert.equal(await p.locator('#missing-amount').innerText(),'1');
 await p.selectOption('#type-filter','report');await p.fill('#search','отсутствует');await custom(p,'2027-02-01','2027-02-28');
 assert.equal(await p.locator('#soon-count').innerText(),'3'); assert.equal(await p.locator('#overdue').innerText(),'1');
 assert.match(await p.locator('#overdue-events').innerText(),/Старое событие/);
 assert.equal(await p.locator('#events article').count(),0);
});

test('границы периода, предупреждения и календарь соответствуют списку',async t=>{const p=await setup(t);
 await custom(p,'2027-01-15','2027-01-22');assert.equal(await p.locator('#coverage-warning').isHidden(),true);
 assert.deepEqual(await p.locator('#events h3').allTextContents(),['Начало отсчёта','Сегодня','Завершено','Завтра','Седьмой день']);
 await p.selectOption('#type-filter','payment');await p.selectOption('#status-filter','unpaid');await p.fill('#search','ЗАВТРА');
 assert.deepEqual(await p.locator('#events h3').allTextContents(),['Завтра']);await p.click('#calendar-view');
 assert.equal(await p.locator('[data-day="2027-01-16"] small').innerText(),'1 соб.');
 assert.equal(await p.locator('[data-day="2027-01-23"] small').count(),0);
 await p.click('[data-day="2027-01-16"]');assert.deepEqual(await p.locator('#day-events h3').allTextContents(),['16.01.2027','Завтра']);
 await p.click('#next-month');assert.equal(await p.locator('#grid small').count(),0);await p.click('#prev-month');
 assert.equal(await p.locator('#type-filter').inputValue(),'payment'); assert.equal(await p.locator('#search').inputValue(),'ЗАВТРА');
 await custom(p,'2026-12-15','2027-02-03');const warn=await p.locator('#coverage-warning').innerText();assert.match(warn,/15\.12\.2026 — 31\.12\.2026/);assert.match(warn,/01\.02\.2027 — 03\.02\.2027/);
 await custom(p,'2027-02-01','2027-02-28');assert.match(await p.locator('#coverage-warning').innerText(),/01\.02\.2027 — 28\.02\.2027/);
 await p.click('#list-view');await p.selectOption('#type-filter','all');await p.selectOption('#status-filter','all');await p.fill('#search','');assert.match(await p.locator('#events').innerText(),/Своя задача в феврале/);assert.equal(await p.locator('#coverage-warning').isVisible(),true);
 await p.setViewportSize({width:390,height:844});assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await custom(p,'2027-03-01','2027-02-01');assert.equal(await p.locator('#period-error').isVisible(),true);assert.equal(await p.locator('#events article').count(),0);
 await p.selectOption('#period','2027');assert.match(await p.locator('#period-label').innerText(),/01\.01\.2027 — 31\.12\.2027/);
});


test('напоминания обновляются после смены локальной даты без перезагрузки',async t=>{const p=await setup(t);assert.equal(await p.locator('#soon-count').innerText(),'3');
 await p.evaluate(()=>{const Original=Date;window.Date=class extends Original{constructor(...args){super(...(args.length?args:[2027,0,16,12]))}static now(){return new Original(2027,0,16,12).getTime()}};window.testMinute()});
 assert.equal(await p.locator('#soon-count').innerText(),'3');assert.equal(await p.locator('#overdue').innerText(),'2');assert.match(await p.locator('#overdue-events').innerText(),/Начало отсчёта/);
 await p.evaluate(()=>{const Original=Date;window.Date=class extends Original{constructor(...args){super(...(args.length?args:[2027,0,17,12]))}};window.dispatchEvent(new Event('focus'))});assert.equal(await p.locator('#overdue').innerText(),'3');
});
