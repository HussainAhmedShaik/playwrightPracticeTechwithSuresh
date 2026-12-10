import { test, expect,chromium } from '@playwright/test';

test('Assignment-getByRole', async () => {

    // Launch browser
    const browser = await chromium.launch({ headless: false });

    // Create a new browser context
    const context = await browser.newContext();

    // Create a new page
    const page = await context.newPage();

    await page.setContent(`
        <h1>Login Page</h1>
        <input type="text" aria-label="Username">
        <input type="password" aria-label="Password">
        <button>Login</button>
        <a href="/register">Register</a>
        <button>Submit</button>
    `);

    // Login button
    const login = page.getByRole('button', {name: 'Login', exact: true});

    // Register link
    const register = page.getByRole('link', {name: 'Register', exact: true});

    // Submit button
    const submit = page.getByRole('button', {name: 'Submit', exact: true});

    // Username input field
    const usernameInput = page.getByRole('textbox', {name: 'Username', exact: true});

    // Password input field
    const passwordInput = page.getByRole('textbox', {name: 'Password', exact: true});

    await usernameInput.fill('hussain');
    await passwordInput.fill('123456');

    // Verify Login is visible
    await expect(login).toBeVisible();
    console.log('Login button is visible');

    // Verify Submit is enabled
    await expect(submit).toBeEnabled();
    console.log('Submit button is enabled');

    // Click Login
    await test.step('Click Login', async () => {
        await login.click();
    });

    // Click Register
    await test.step('Click Register', async () => {
        await register.click();
    });

});
