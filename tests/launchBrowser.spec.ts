import{test,chromium} from '@playwright/test';
test('Launch the Browser', async ()=>{

    // Browser Launch
const browser = await chromium.launch({headless:false});
// Create a new browser context
const context =await browser.newContext();

// Create a new page
 const page = await context.newPage();

 // Navigate to the URL
 
 await page.goto('https://www.youtube.com');

 await page.waitForTimeout(5000);

 await browser.close();

});