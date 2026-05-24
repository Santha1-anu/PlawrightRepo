import { getCellData } from "../utils/ExcelReader2";
import {test,expect}from '@playwright/test'
test('Login using Row and Column',async({page})=>{
    const uname=getCellData(2,1)
    const pword=getCellData(2,2)
    await page.goto('https://www.saucedemo.com')
    const username=page.locator("//input[@data-test='username']")
    const password=page.locator("//input[@data-test='password']")
    await username.fill(uname)
    await password.fill(pword)
    await page.locator("//input[@name='login-button']").click()
    
    //await login.click()
}
)