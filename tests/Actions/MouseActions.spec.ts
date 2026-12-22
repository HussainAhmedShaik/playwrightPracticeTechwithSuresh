/*Mouse actions :Operations performed using the mouse to intracted with web elemnets

Types of mouse action:
1.click - click();
2. Double click - dblclick();
3.Right Click - click({button:right});
4.Mouse Hover
5.Mouse Move
6..Mouse Scroll
7.Mouse down
8.Mouse Up
*/

import {test,expect} from '@playwright/test'

test('Mouse actions ',async({page})=>{

    await page.goto("https://techwithsuresh.lovable.app/test#mouse-actions");

    await page.locator('#test-hover-card').hover();
    await page.waitForTimeout(3000);

    await page.mouse.move(300,200);
    await page.waitForTimeout(3000);

    await page.mouse.wheel(0,500);
    await page.waitForTimeout(3000);

    await page.mouse.move(300,200);
    await page.waitForTimeout(3000);

    await page.mouse.down();
    await page.waitForTimeout(3000);

    await page.mouse.move(500,300);
    await page.waitForTimeout(3000);

    await page.mouse.up();
    await page.waitForTimeout(3000);   
})