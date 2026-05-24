import { test,expect } from "@playwright/test";
test('Calender Validation',async({page})=>{
    page.goto('https://selenium.qabible.in/date-picker.php')
    const datePicker=page.locator('#single-input-field')
    await datePicker.click()
    const targetyear=1997
    await expect(page.locator('.datepicker-dropdown')).toBeVisible()//wait until the calender pop up elemnt is visible on the page,and verify that it is displayed.
const calenderSwitch=page.locator('.datepicker-switch:visible')//visible is used to select and visible only that particular element
await calenderSwitch.click()
await calenderSwitch.click()
let attempts=10
while(attempts--){
    const decades=await calenderSwitch.innerText()//to get the text visible on the screen
    const startyear=parseInt(decades.split('-')[0].trim())//first decades-"2020-2029",split will split it into ["2020","2029"],0th index will give [2020],convert string to integer using parseInt,trim used to eliminate extra spaces we will get [0]="2020"

if(targetyear>=startyear && targetyear<=startyear+9 ) 
    break
await page.locator('.prev:visible').click()//visible is used to select only the visible elemnts
}
await page.locator('.year:visible').filter({hasText:'1997'}).click()//hasText is used to filter elmnts based on the visible text
await page.locator('.month:visible').filter({hasText:'Feb'}).click()
await page.locator('.day:visible').filter({hasText:/^9$/}).click()
await page.locator('#button-one').click()
}

)
//npm install -D allure-playwright allure-commandline 
//dir allure results :to confirm report generated or not
//npx allure generate allure-results --clean -o allure-report :to generate report
//npx allure open allure-report :to open allure report