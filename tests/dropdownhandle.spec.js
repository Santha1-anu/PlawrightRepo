import {test,expect}from '@playwright/test'
test ('Drop Down Handling',async({page})=>
{
await page.goto('https://selenium.qabible.in/select-input.php') //standared drop down and custom drop down
const drop=page.locator("//select[@id='single-input-field']")
//await drop.selectOption({label:'Red'})//label property is 
//await drop.selectOption({value:'Red'})
await drop.selectOption({index:1})
}
)