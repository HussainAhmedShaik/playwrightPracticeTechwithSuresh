import {test, expect,chromium} from '@playwright/test';

test('Assignment-getByLable',async()=>{


    // Launch browser
    const browser = await chromium.launch({ headless: false });

    // Create a new browser context
    const context = await browser.newContext();

    // Create a new page
    const page = await context.newPage();

    await page.setContent(`
        <label for="firstname">First Name</label>
        <input id="firstname">

        <label for="lastname">Last Name</label>
        <input id="lastname">

        <label for="email">Email Address</label>
        <input id="email">

        <label for="password">Password</label>
        <input id="password">
        `);

     const firstNameInput = page.getByLabel('First Name', { exact: true });

     const lastNameInput = page.getByLabel('Last Name', { exact: true });

     const emailInput = page.getByLabel('Email Address', { exact: true });

     const passwordInput = page.getByLabel('Password', { exact: true });

     await firstNameInput.fill('John');
     console.log('First Name input filled');

     await lastNameInput.fill('Doe');
    console.log('Last Name input filled');

     await emailInput.fill('john.doe@example.com');
     console.log('Email Address input filled');

    await passwordInput.fill('password123');
    console.log('Password input filled');

    await expect(emailInput).toBeVisible();
    console.log('Email Address input is visible');

})