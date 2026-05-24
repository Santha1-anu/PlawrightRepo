import{ test,expect}from '@playwright/test'
const validCredentials=require('../utils/testcredential.json')//import statement,two dots represent different folder,single dot means one folder
//before each:it is the hook used to give url inside it ,where it gets executed before each test case
//it is same as that of before test in selenium.
test.beforeEach(async({page})=>
{
    await page.goto('https://www.saucedemo.com')
}
)
  test('Login Using Valid Credentials',async({page})=>
  {
    const usernameValue=validCredentials.username
    const passwordValue=validCredentials.password
    const username=page.locator("//input[@id='user-name']")
    await username.fill(usernameValue)
    const password=page.locator("//input[@id='password']")
    await password.fill(passwordValue)
    const login=page.locator("//input[@id='login-button']")
    await login.click()
    //assertion
    const title=await page.title()
    console.log(title)
    //await expect(page).toHaveTitle("Swag Labs")
//using url assertion
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
  }
)
//testcase to login using invalid credentials and thus getting login page url
test.only('Login Using InValid Credentials',async({page})=>
  {
    const username=page.locator("//input[@id='user-name']")
    await username.fill('standard_user')
    const password=page.locator("//input[@id='password']")
    await password.fill('secret_sauce1')
    const login=page.locator("//input[@id='login-button']")
    await login.click()
    //assertion
    //const title=await page.title()
   // console.log(title)
    //await expect(page).toHaveTitle("Swag Labs")
//using url assertion
await expect(page).toHaveURL("https://www.saucedemo.com/")
  }
)
//visual testing is used to check ui,first capture a screenshot and is called baseline screenshot and then compare with the second screenshot