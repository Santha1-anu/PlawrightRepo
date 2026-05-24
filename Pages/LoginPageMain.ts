import { InventoryPage } from "./InventoryPage"
import{Page,Locator}from '@playwright/test' //import typescript

export class LoginPage   //export used to use all the elemnts here to the test class
{
page:Page
username:Locator
password:Locator
submit:Locator
constructor(page:Page){
    this.page=page//this.page is the property wherethis.page=page stores inorder to access the elements in the page which is given inside the methods
    this.username=page.locator('#user-name')//this.username is used to access it inside other methods in the same loginpage
    this.password=page.locator('#password')
    this.submit=page.locator('#login-button')
}
async goto()//userdefined method 
{
    await this.page.goto('https://www.saucedemo.com/')//need to launch url in the current page
    return this//since this is an initial step it dnt go anywhere
}
async login(user:string,pass:string)//giving parameters inside the method inorder to call them in test class
{
    await this.username.fill(user)
    await this.password.fill(pass)
    await this.submit.click()
    return new InventoryPage(this.page)
}
}