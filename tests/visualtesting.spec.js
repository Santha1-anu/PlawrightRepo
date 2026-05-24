import{test,expect}from '@playwright/test'
test('Visual Testing With Playwright',async({page})=>
{
    await page.goto('https://www.saucedemo.com/')
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('loginpage.png',{threshold:0.2,maxDiffPixels:7000})
}
)
/*line 5:waitForLoadState() is used to wait until the page is completely loaded(which includes page and all of its elements in the dome).
line 6:LoginPage.png is the file name.toHave Screenshot method is used to capture the screenshot,threshold means etra matram visual difference nmuku allow chyam.If 0 threshhold is giving strictly no difference is allowed.
maxDiffPixels means etra pixels vare difference we can allow.Here we gave 7000.It comes above 7000 then test case will fail.In normal sites using maxDiffPixels we can give frm 3000 to 8000 and in large sites we can give from 8k to 16000.
base line screenshots come inside test>snapshot*/