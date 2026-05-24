import { Given,When,Then,setDefaultTimeout } from '@cucumber/cucumber'//and fn is not used here.setdefault timer is used to increase wa8ing time.
import { chromium } from 'playwright'//to import chromium browser functionalities frm plyri8
import assert from 'assert'// to import assertion functionalities
setDefaultTimeout(60000)
let browser//stores browser
let page//stores webpages,browser and page are declared outside function to make them accessible throughout the steps definition file.
Given('user is on login page',async function(){//this is the step definition syntax
browser =await chromium.launch({headless:false})//to open browser in visible mode we give headless false,otherwise we will use true and store into a browser variable for furthert actions
const context=await browser.newContext()//newContext will create a new browser session
page=await context.newPage()//new tab or webpage will be created
await page.goto('https://www.saucedemo.com/')
})

When('user enters valid username and password',async function(){
    await page.fill('#user-name','standard_user')
    await page.fill('#password','secret_sauce')
})

When('user enters invalid username {string} and correct password {string}',async function(username,password){
    await page.fill('#user-name',username)
    await page.fill('#password',password)
})

When('click on login button',async function(){
    await page.click('#login-button')
})

Then('user should navigate to home page',async function(){
    const title=await page.title()
    assert.ok(title.includes('Swag Labs'))//includes method to verify specified text is present or not
    await browser.close()
})

Then('user should not navigate to home page',async function(){
    const error=await page.locator("//h3[@data-test='error']").textContent()
    assert.ok(error.includes('Epic sadface: Username and password do not match any user in this service'))
    await browser.close()
})
//npx cucumber-js    
//npx cucumber-js features/login.feature --require step-definitions/*.js