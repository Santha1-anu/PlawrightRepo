import {test,expect}from '@playwright/test'
test('Mouse Events in Playwright',async({page})=>
{
    await page.goto('https://selenium.qabible.in/')
    const mousehover=page.locator('#others').hover()
await page.goto('https://selenium.qabible.in/drag-drop.php')
//const rightClick=page.locator("//span[ text()='Draggable n°1']").click({button:'right'})
//const doubleClick=page.locator("//span[ text()='Draggable n°2']").dblclick()
const draganddrop =await page.locator("//span[ text()='Draggable n°2']").dragTo(page.locator("#mydropzone"))
}
)