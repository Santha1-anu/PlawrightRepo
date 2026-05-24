import{getData}from '../utils/ExcelReader'
import { LoginPage } from '../Pages/LoginPage'
import{test,expect}from '@playwright/test'
const credential=getData()
test('Login using valid credentials',async({page})=>{
    for(const data of credential){

const loginpage=new LoginPage(page)//create object loginpage and pass the parameter page,pass fixture to constructor
await loginpage.goto()
await loginpage.login(data.username,data.password)
//const inventPage=await(await loginpage.goto()).login('standard_user','secret_sauce')//chaining of method
}
})
