//An e to e testing check the complete flow of the application from start to finish like real user.
import{test,expect}from '@playwright/test'
test('End to End Testing In playwright',async({page})=>
{
    await page.goto('https://www.saucedemo.com')
const username=page.locator('#user-name')
await username.fill('standard_user')
const password=page.locator('#password')
await password.fill('secret_sauce')
const login=page.locator('#login-button')
await login.click()
const addToCart=page.locator("//button[@id='add-to-cart-sauce-labs-backpack']")
await addToCart.click()
const cartAvatar=page.locator("//a[@class='shopping_cart_link']")
await cartAvatar.click()
const checkOut=page.locator('#checkout')
await checkOut.click()
const firstName=page.locator("//input[@name='firstName']")
await firstName.fill('Anitha')
const lastName=page.locator('#last-name')
await lastName.fill('Lal')
const pinCode=page.locator('#postal-code')
await pinCode.fill('695005')
const cntnue=page.locator('#continue')
await cntnue.click()
const finish=page.locator('#finish')
await finish.click()
    await expect(page.locator("//h2[@class='complete-header']")).toHaveText('Thank you for your order!')
   
    //await page.pause()



}
)