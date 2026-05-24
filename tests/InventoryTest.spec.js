import { LoginPage } from '../Pages/loginPage'
import { InventoryPage } from '../Pages/InventoryPage'
import{test,expect}from '@playwright/test'

test('Add product to cart',async({page})=>{
const loginpage=new LoginPage(page)
await loginpage.goto()
await loginpage.login('standard_user','secret_sauce')
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

const addProductToCart=new InventoryPage(page)
await addProductToCart.addProduct('Anu','L','697003')
const text=await page.getByText("//h2[@class='complete-header']")
console.log(text)
}
)