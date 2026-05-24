import{ test,expect}from '@playwright/test'//official testrunner of playwright is imported
test('Browser Context Playwright Test',async({browser})=>{  //test means test case,test name is given in the quotes,browser fixture
    const context=await browser.newContext()//this will create a new browser session
    const page=await context.newPage()//create a new tab inside that session,page is a variable,const is a datatype
    await page.goto('https://selenium.qabible.in/')//goto is used to url launch
})
/*step 1:browser start
session create
tab create
launch website*/
test.only('page playwright test' ,async({page})=>
{
    await page.goto('https://selenium.qabible.in/')
    const title=await page.title()
    console.log(title)
    await expect(page).toHaveTitle("Obsqura Testing")
})

//Assertion
//Title validation
