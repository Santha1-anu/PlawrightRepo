import{test,expect} from '@playwright/test'
test.only('Page Locater Test', async({page})=>
{
await page.goto('https://selenium.qabible.in/simple-form-demo.php')
const messagebox = page.locator('#single-input-field')
/*const secondmessagebox=page.locator('.form-control')
const getTotal=page.locator("//button[@id='button-two']")
const getTotalText=page.locator("//button[text()='Get Total']")*/
const showmessage=page.locator('#button-one')
await messagebox.fill("Anitha")
await showmessage.click()

});

//Special locators

test.only('Special Locators', async({page})=>
{
await page.goto('https://groceryapp.uniqassosiates.com/admin')
const username=page.locator("//input[@name='username']")
await username.fill("admin")
const password=page.locator("//input[@name='password']")
await password.fill("admin")
const signin=page.locator("//button[text()='Sign In']")
await signin.click()
//await page.goto('https://groceryapp.uniqassosiates.com/admin/list-admin')
//await page.getByRole('button',{name:'Active'}).nth(5).click()
})

/***************************************/
test.only('Special Locator1', async({page})=>
{
    await page.goto('https://groceryapp.uniqassosiates.com/admin')
    const username=page.locator("//input[@name='username']")
    await username.fill("admin")
    const password=page.locator("//input[@type='password']")
    await password.fill("admin")
    const signin=page.locator("//button[@type='submit']")
    await signin.click()
    await page.goto('https://groceryapp.uniqassosiates.com/admin/list-admin')
//await page.getByRole('button',{name:'Active'}).nth(0).click()
//await page.getByText('Active').nth(5).click()//syntax: page.getByText('Text')
//await page.getByText('Active').first().click()
await page.getByText('Active').last().click()
}
)
