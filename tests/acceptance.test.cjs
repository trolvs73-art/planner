const {test}=require('node:test');const assert=require('node:assert/strict');const {chromium}=require('playwright');const {pathToFileURL}=require('node:url');const path=require('node:path');const fs=require('node:fs');
const chrome=process.env.CHROME_PATH||(process.platform==='win32'&&['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync));
const url=pathToFileURL(path.resolve('index.html')).href;
async function setup(t,viewport){const browser=await chromium.launch(chrome?{executablePath:chrome,headless:true}:{headless:true});t.after(()=>browser.close());const context=await browser.newContext({offline:true,viewport,acceptDownloads:true});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(url);return {page,errors}}
async function createProfile(page){await page.click('#add-profile');await page.fill('#profile-form [name=name]','Профиль');await page.check('[name=regimes][value="УСН"]');await page.click('#profile-form button:not([type])')}

test('ключевые действия доступны с клавиатуры без сети',async t=>{const {page,errors}=await setup(t,{width:1280,height:800});
 await page.locator('#empty-add').focus();await page.keyboard.press('Enter');assert.equal(await page.getByRole('dialog',{name:'Новый профиль'}).isVisible(),true);
 await page.fill('#profile-form [name=name]','Не сохранён');await page.keyboard.press('Escape');assert.equal(await page.locator('#empty').isVisible(),true);
 await createProfile(page);await page.locator('#add-event').focus();await page.keyboard.press('Enter');assert.equal(await page.getByRole('dialog',{name:'Новое событие'}).isVisible(),true);
 await page.fill('#event-form [name=title]','Отменён');await page.keyboard.press('Escape');assert.equal(await page.locator('#event-dialog').evaluate(e=>e.open),false);
 const chooser=page.waitForEvent('filechooser');await page.locator('#import-button').focus();await page.keyboard.press('Enter');assert.equal((await chooser).isMultiple(),false);
 const download=page.waitForEvent('download');await page.locator('#export').focus();await page.keyboard.press('Enter');await page.fill('#security-password','Тестовый пароль 12345');await page.fill('#security-confirm','Тестовый пароль 12345');await page.locator('#security-submit').focus();await page.keyboard.press('Enter');assert.match((await download).suggestedFilename(),/\.json$/);
 await page.click('#calendar-view');assert.equal(await page.getByRole('button',{name:'Предыдущий месяц'}).isVisible(),true);assert.equal(await page.getByRole('button',{name:'Следующий месяц'}).isVisible(),true);
 assert.deepEqual(errors,[]);
});

test('длинные события и календарь не расширяют страницу на телефоне',async t=>{const {page,errors}=await setup(t,{width:320,height:720});await createProfile(page);
 await page.click('#add-event');await page.fill('#event-form [name=title]','Длинноеназвание'.repeat(12));await page.fill('#event-form [name=date]','2027-01-12');await page.click('#event-form button:not([type])');await page.selectOption('#period','all');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await page.click('#calendar-view');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await page.click('#edit-profile');assert.equal(await page.getByRole('dialog',{name:'Настройка профиля'}).isVisible(),true);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.deepEqual(errors,[]);
});
