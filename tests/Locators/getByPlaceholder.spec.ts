import {test,expect,chromium} from '@playwright/test';

test('Assigment-getByPlaceholder', async ()=>{


    // Launch browser
    const browser = await chromium.launch({ headless: false });

    // Create a new browser context
    const context = await browser.newContext();

    // Create a new page
    const page = await context.newPage();

    await page.setContent(`
        <input placeholder="Enter Username">
        <input placeholder="Enter Email">
        <input placeholder="Enter Mobile Number">
        <input placeholder="Enter Password">
        <input placeholder="Confirm Password">
        `);

const username= page.getByPlaceholder('Enter Username',{exact : true});
if(await username.isVisible()){
    console.log('Username Input is visible');
    await username.fill('hussain');
    console.log('Username Input Filled');
}else {
    console.log('Username Input is not visible');
}

    

const email=page.getByPlaceholder('Enter Email',{exact : true});
if(await email.isVisible()){
    console.log('Email Input is visible');
    await email.fill('hussain@QA.com');
    console.log('Email Input Filled');
}else{
    console.log('Email Input is not visible');
}
    
    

const mobileNumber=page.getByPlaceholder('Enter Mobile Number',{exact : true});
if(await mobileNumber.isVisible()){
    console.log('Mobile Number Input is visible');
    await mobileNumber.fill('1234567890');
    console.log('Mobile Number Input Filled');

}else {
    console.log('Mobile Number Input is not visible');
}


const password=page.getByPlaceholder('Enter Password',{exact : true});
if(await password.isVisible()){
    console.log('Password Input is visible');
    await password.fill('password123');
    console.log('Password Input Filled');
}else{
    console.log('Password Input is not visible');
}
    

const confirmPassword=page.getByPlaceholder('Confirm Password',{exact : true});
if(await confirmPassword.isVisible()){
    console.log('Confirm Password Input is visible');
    await confirmPassword.fill('password123');
    console.log('Confirm Password Input Filled');
}else{
    console.log('Confirm Password Input is not visible');
}

});