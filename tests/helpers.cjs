const defaultPassword='Тестовый пароль 12345';
async function completeSecurity(page,password=defaultPassword){if(!await page.locator('#security-dialog').isVisible())return;await page.fill('#security-password',password);if(await page.locator('#security-confirm').isVisible())await page.fill('#security-confirm',password);await page.click('#security-submit');await page.locator('#security-dialog').waitFor({state:'hidden'})}
async function openProfile(page,password=defaultPassword){await page.click('#add-profile');await completeSecurity(page,password);await page.locator('#profile-dialog').waitFor({state:'visible'})}
async function reload(page,password=defaultPassword){await page.evaluate(()=>saveQueue);await page.reload();if(await page.locator('#security-toggle').innerText()==='Открыть профиль'){await page.click('#security-toggle');await completeSecurity(page,password)}}
module.exports={defaultPassword,completeSecurity,openProfile,reload};
