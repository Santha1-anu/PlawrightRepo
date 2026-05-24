import {test,expect} from '@playwright/test'
test('Alert Handling',async({page})=>
{
await page.goto("https://selenium.qabible.in/javascript-alert.php")
page.on('dialog',async dialog=>{//on method used to listen the event,dialog in single quotes is an event to handle alert.
    expect(dialog.message()).toBe('I am a Javascript alert box!')//dialog well get the message in the alert box and compare using toBe method and 
     await dialog.accept()//dialog is an object used to handle or control the alert
})
const clickme=page.locator("//button[@onclick='jsAlert()']")
await clickme.click()
})

//confirmation alert

test.only('Confirmation Alert Handling',async({page})=>{
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    page.on('dialog',async dialog=>{
        //expect(dialog.message()).toBe('Press a button!')
        //await dialog.accept()
       await dialog.dismiss()
      
    })
const clickme2=page.locator("//button[@onclick='jsConfirm()']")
await clickme2.click()

}
)
/*test.only('Confirmation Alert Handling',async({page})=>{
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    page.on('dialog',async dialog=>{
        expect(dialog.message()).toBe('Press a button!')
        dialog.accept()
    })
const clickme2=page.locator("//button[@onclick='jsConfirm()']")
await clickme2.click()*/
