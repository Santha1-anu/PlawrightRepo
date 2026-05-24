import {test,expect} from '@playwright/test'
test('Checkbox in Playwright',async({page})=>
{
await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
const check1=page.locator("//input[@value='option-1']")
await check1.check()
const chk3=page.locator("//input[@value='option-3']")
await chk3.check()
//await chk3.click()
await chk3.uncheck()
const status=await chk3.isChecked()
console.log(status)
})