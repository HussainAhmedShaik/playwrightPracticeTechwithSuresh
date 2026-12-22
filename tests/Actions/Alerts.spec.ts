import {test,expect} from '@playwright/test'

test('Alerts ',async({page})=>{

     page.on('dialog',async dialog=>{

        console.log(dialog.message())
        //await dialog.accept();
        //await dialog.dismiss();
        await dialog.accept("Hussain");
    });

    await page.goto("https://techwithsuresh.lovable.app/test#alerts");
    
    // await page.locator('#test-alert-button').click();
    // await page.waitForTimeout(3000);
    
    // await  expect(page.getByTestId('test-dialog-result')).toHaveText('Alert closed');
    
    // await page.getByTestId('test-confirm-button').click();
    // await  expect(page.getByTestId('test-dialog-result')).toHaveText('Confirm: Cancel');
   
    await page.getByTestId('test-prompt-button').click();
    await page.waitForTimeout(3000);

    await  expect(page.getByTestId('test-dialog-result')).toHaveText('Hello Hussain');


    await page.waitForTimeout(5000);

})