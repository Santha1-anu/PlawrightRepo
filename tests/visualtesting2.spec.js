import{test,expect}from '@playwright/test'
test('Visual Testing Dynamic Page',async({page})=>
{
    await page.goto("https://selenium.qabible.in/")
    await page.waitForLoadState('networkidle')
    await page.locator("//div[@id='carouselExampleIndicators']").evaluate((element)=>{
        element.style.display='none'
    })
    await expect(page).toHaveScreenshot('Obsqura.png',{threshold:0.02,maxDiffPixels:8000})

}
)
/*Here we hide the dynamic element by locating it and element in the line 6 is the keyword used to represent the located item.*/