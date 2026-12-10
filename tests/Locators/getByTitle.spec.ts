import {test,expect,chromium} from  '@playwright/test';

test('Assignment-getByTitle()', async ()=>{


    // Launch browser
    const browser = await chromium.launch({ headless: false });

    // Create a new browser context
    const context = await browser.newContext();

    // Create a new page
    const page = await context.newPage();

await page.setContent(`
<button title="Close Window">X</button>
<button title="Refresh Page">Refresh</button>
<button title="Download Report">Download</button>
<button title="Help Information">Help</button>
`);

const closeWindowButton= page.getByTitle('Close Window',{exact:true});
const refreshPageButton= page.getByTitle('Refresh Page',{exact:true});
const downloadReportButton= page.getByTitle('Download Report',{exact:true});
const helpInformationButton= page.getByTitle('Help Information',{exact:true});

// Click Close Window
if(await closeWindowButton.isVisible()){
    await closeWindowButton.click();
    console.log('Close Window button clicked');
}else{
    console.log('Close Window Button is not Visible');
}

// Click Refresh Page
if(await refreshPageButton.isVisible()){
    await refreshPageButton.click();
    console.log('Refresh Page Button Clicked');
}else{
    console.log('Refresh Page Button is not Visible');
}

// Click Download Report
if(await downloadReportButton.isVisible()){
    await downloadReportButton.click();
    console.log('Download Report Button Clicked');
   
}else{
    console.log('Download Report Button is not Visible');
}
await expect(downloadReportButton).toBeVisible();
console.log('DownLoad Report Button Visibility Verified');

// Click Help Information
if(await helpInformationButton.isVisible()){
    await helpInformationButton.click();
    console.log('Help Information Button Clicked');
}else{
    console.log('Help Information Button is not Visible');
}



});