import {test,expect}from '@playwright/test'
test ('CheckBox ',async({page})=>
{
await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
const chkbox=page.locator("//input[@value='option-1']")
await chkbox.check()
const chk3=page.locator("//input[@value='option-3']")
await chk3.uncheck()
const status=await chk3.isChecked()
console.log(status)
}
)