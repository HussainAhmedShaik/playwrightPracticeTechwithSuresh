import {test,expect,chromium} from  '@playwright/test';

test('Assignment-getByText', async ()=>{


    // Launch browser
    const browser = await chromium.launch({ headless: false });

    // Create a new browser context
    const context = await browser.newContext();

    // Create a new page
    const page = await context.newPage();

await page.setContent(`
<h1>Welcome to TechWithSuresh Academy</h1>
<p>Playwright Automation Testing</p>
<p>Learn TypeScript</p>
<button>Start Learning</button>
<span>Course Successfully Added</span>
`);

//• Identify the academy heading and verify both paragraph texts.

const academyHeading = page.getByText('Welcome to TechWithSuresh Academy',{exact:true});
await expect(academyHeading).toHaveText('Welcome to TechWithSuresh Academy');
await expect(academyHeading).toBeVisible();
console.log('Academy heading is visible');

const paragraph1= page.getByText('Playwright Automation Testing',{exact:true});
await expect(paragraph1).toHaveText('Playwright Automation Testing');

const paragraph2= page.getByText('Learn TypeScript',{exact:true});
await expect(paragraph2).toHaveText('Learn TypeScript');

// Click Start Learning and verify Course Successfully Added.
const startLearningButton= page.getByText('Start Learning',{exact:true});
await startLearningButton.click();
console.log('Start Learning button clicked');

const courseAddedText= page.getByText('Course Successfully Added',{exact:true});
await expect(courseAddedText).toBeVisible();
console.log('Course Successfully Added');
});

