import {test, expect,chromium} from '@playwright/test';

test('Assignment-getByAltText()',async()=>{


    // Launch browser
    const browser = await chromium.launch({ headless: false });

    // Create a new browser context
    const context = await browser.newContext();

    // Create a new page
    const page = await context.newPage();

    await page.setContent(`
    <img src="logo.png" alt="Academy Logo">
    <img src="java.png" alt="Java Course">
    <img src="playwright.png" alt="Playwright Course">
    <img src="typescript.png" alt="TypeScript Course">
    `);

    const logo=page.getByAltText('Academy Logo',{exact:true});
    if(await logo.isVisible()){
        console.log('Academy Logo is visible');
    }else{
        console.log('Academy logo is not Visible')
    }
    await expect(logo).toBeVisible();


    const java=page.getByAltText('Java Course',{exact:true});
    if(await java.isVisible()){
        console.log('Java Course is visible');
    }else{
        console.log('Java Course is not visible');
    }
    await expect(java).toBeVisible();

    const playwright=page.getByAltText('Playwright Course',{exact:true});
    if(await playwright.isVisible()){
        console.log('Playwright Course is visible');
    }else{
        console.log('Playwright Course is not Visible');
    }
    await expect(playwright).toBeVisible();

    const typescript=page.getByAltText('TypeScript Course',{exact:true});
    if(await typescript.isVisible()){
        console.log('TypeScript Course is visible');
    }else{
        console.log('TypeScript Course is not Visible');
    }
    await expect(typescript).toBeVisible();


});