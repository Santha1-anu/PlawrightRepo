import{ test,expect}from '@playwright/test'
test.beforeEach(async({page})=>
{
    await page.goto('https://www.saucedemo.com')
}
)
  test('@smoke Login Using Valid Credentials',async({page})=>
  {
    const username=page.locator("//input[@id='user-name']")
    await username.fill('standard_user')
    const password=page.locator("//input[@id='password']")
    await password.fill('secret_sauce')
    const login=page.locator("//input[@id='login-button']")
    await login.click()
    //assertion
    const title=await page.title()
    console.log(title)
    await expect(page).toHaveTitle("Swag Labs")
//using url assertion
//await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
  }
)
//testcase to login using invalid credentials and thus getting login page url
test('@smoke Login Using InValid Username',async({page})=>
  {
    const username=page.locator("//input[@id='user-name']")
    await username.fill('standard_user1')
    const password=page.locator("//input[@id='password']")
    await password.fill('secret_sauce')
    const login=page.locator("//input[@id='login-button']")
    await login.click()
   
await expect(page).toHaveURL("https://www.saucedemo.com/")
  }
)

test.only('Login Using InValid Password',async({page})=>
  {
    const username=page.locator("//input[@id='user-name']")
    await username.fill('standard_user')
    const password=page.locator("//input[@id='password']")
    await password.fill('secret_sauce1')
    const login=page.locator("//input[@id='login-button']")
    await login.click()
    
await expect(page).toHaveURL("https://www.saucedemo.com/")
  }
)

test.only('Login Using InValid Username and Password',async({page})=>
  {
    const username=page.locator("//input[@id='user-name']")
    await username.fill('standard_user1')
    const password=page.locator("//input[@id='password']")
    await password.fill('secret_sauce1')
    const login=page.locator("//input[@id='login-button']")
    await login.click()
    
await expect(page).toHaveURL("https://www.saucedemo.com/")
  }
)
//tags are used to group or filter test cases.The tag will usually starts with '@' symbol