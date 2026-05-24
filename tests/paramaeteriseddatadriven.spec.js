import{ test,expect}from '@playwright/test'
const dataset=require('../utils/parameterisedtestdata.json')
test.beforeEach(async({page})=>{
    await page.goto('https://www.saucedemo.com')
})
for(const data of dataset){
test.only(`Login Using InValid Credentials ${data.username} ${data.password}`,async({page})=>
  {
    const username=page.locator("//input[@id='user-name']")
    await username.fill(data.username)
    const password=page.locator("//input[@id='password']")
    await password.fill(data.password)
    const login=page.locator("//input[@id='login-button']")
    await login.click()
  })
}