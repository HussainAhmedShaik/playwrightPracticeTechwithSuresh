import {test, expect,chromium} from '@playwright/test';

test('Assignment-getByTestId()',async()=>{


    // Launch browser
    const browser = await chromium.launch({ headless: false });

    // Create a new browser context
    const context = await browser.newContext();

    // Create a new page
    const page = await context.newPage();

    await page.setContent(`
<input data-testid="username">
<input data-testid="password">
<button data-testid="login-button">Login</button>
<button data-testid="reset-button">Reset</button>
<div data-testid="success-message">Login Successful</div>
`);


// Declaring elements using getByTestId
const username=page.getByTestId('username');
const password=page.getByTestId('password');
const loginButton=page.getByTestId('login-button');
const resetButton=page.getByTestId('reset-button');
const successMessage=page.getByTestId('success-message');

//Intercatig with elements
// filling username input
if(await username.isVisible()){
    console.log('Username Input is Visible');
    await username.fill('hussain');
    console.log('Username Input filled');
}else{
    console.log('Username Input is not Visible');
}

// filling password input
if(await password.isVisible()){
    console.log('Password Input is Visible');
    await password.fill('password123');
    console.log('Password Input filled');
}else{
    console.log('Password Input is not Visible');
}

// Clicking login button
if (await loginButton.isEnabled()) {
    console.log('Login Button is Enabled');
    await loginButton.click();
    console.log('Login Button Clicked');
  } else {
    console.log('Login Button is Disabled');
  }
  await expect(successMessage).toBeVisible();
  await expect(successMessage).toHaveText('Login Successful');
  console.log('Success Message is Visisble and Text Verified');

  // clicking reset button
  if(await resetButton.isEnabled()){
    console.log('Reset Button is Enabled');
    await resetButton.click();
    console.log('Reset Button Clicked');
  }else{
    console.log('Reset Button is Disabled');
  }

  //Count the elements with data-testid attribute
  const testIdElements=[username,password,loginButton,resetButton,successMessage];
  
  let totalcount=0;
  for(const element of testIdElements){
    const count=await element.count();
    totalcount+=count;
  }
  console.log('Total Count of Elements with data-testid attribute:',totalcount);






});