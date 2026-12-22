import { test, chromium, expect } from '@playwright/test';

test('Standard and Multi Select Dropdown', async () => {

    // Launch browser
    const browser = await chromium.launch({
        headless: false
    });

    // Create browser context and page
    const context = await browser.newContext();
    const page = await context.newPage();

    // Navigate to website
    await page.goto('https://techwithsuresh.lovable.app/test#dropdowns');

    // Standard Select Dropdown
    const dropdown = page.locator('#test-course-dropdown');

    await dropdown.scrollIntoViewIfNeeded();

    await dropdown.selectOption({ label: 'Playwright' });

    await expect(dropdown).toHaveValue('Playwright');

    console.log('Selected course: Playwright');

    // Multi Select Dropdown
    const multiSelect = page.locator('#test-multi-dropdown');

    await multiSelect.scrollIntoViewIfNeeded();

    await multiSelect.selectOption([{ label: 'Selenium' },{ label: 'Playwright' },{ label: 'Cypress' }]);

    await expect(multiSelect).toHaveValues(['Selenium','Playwright','Cypress']);

    console.log('Multiple options selected successfully');

    //Searchable Dropdown
    
    // Declare search field
    const searchBox = page.getByPlaceholder('Type to filter courses');

    // Scroll to search field
    await searchBox.scrollIntoViewIfNeeded();

    // Enter partial text
    await searchBox.fill('Play');

    // Locate matching option
    const option = page.getByRole('button', {name: 'Playwright',exact: true});

    // Verify option is visible
    await expect(option).toBeVisible();

    // Select option
    await option.click();

    console.log('Playwright selected successfully');

    await page.waitForTimeout(3000);

    // Close browser
    await browser.close();
});