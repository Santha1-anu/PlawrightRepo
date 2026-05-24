import{test,expect}from '@playwright/test'
test('Multiple window handling',async({page,context})=>{//page-works on current tab,context- work in multiple windows
await page.goto('https://demo.guru99.com/popup.php')
const popup=context.waitForEvent('page')  //waitForEvent to wait for loading new tab,given before a the action is performed,page is an event and given inside a method
const clickhere=page.locator("//a[text()='Click Here']")
await clickhere.click()
const newpopup=await popup//constant variable popup is called to get a new window
await newpopup.waitForLoadState()// waitForLoadState to wait until a new page is loaded
const mailbox=newpopup.locator("//input[@name='emailid']")
await mailbox.fill("arunanitha@gmail.com")
const submit=newpopup.locator("//input[@name='btnLogin']")
await submit.click()

}
)