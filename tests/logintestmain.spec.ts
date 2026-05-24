import { LoginPage } from '../Pages/LoginPage'
import{test,expect}from '@playwright/test'
test('Login using valid credentials',async({page})=>{
    const loginpage=new LoginPage(page)//create object loginpage and pass the parameter page,pass fixture to constructor
await loginpage.goto()
await loginpage.login("standard_user","secret_sauce")

})