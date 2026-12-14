import {test,expect,chromium} from  '@playwright/test';

test('Assignment-getByTitle()', async ()=>{


    // Launch browser
    const browser = await chromium.launch({ headless: false });

    // Create a new browser context
    const context = await browser.newContext();

    // Create a new page
    const page = await context.newPage();

await page.setContent(`
 <h1>Student Registration</h1>
 <label for="name">Full Name</label>
 <input id="name" placeholder="Enter Full Name">
 <label for="email">Email</label>
 <input id="email" placeholder="Enter Email">
 <label for="password">Password</label>
 <input id="password" placeholder="Enter Password">
 <button title="Register Student" data-testid="register-button">
 Register</button>
 <img src="logo.png" alt="Academy Logo">
 <p>Registration Successful</p>
`);

const registerHeading=page.getByText('Student Registration',{exact:true});
const fullNameInput=page.getByLabel('Full Name',{exact:true});
const  enterFullNameInput=page.getByPlaceholder('Enter Full Name',{exact:true});
const enterEmailInput=page.getByPlaceholder('Enter Email',{exact:true});
const enterPasswordInput=page.getByPlaceholder('Enter Password',{exact:true});
const registerButtonByRole=page.getByRole('button',{name:'Register',exact:true});
const registerByTitle=page.getByTitle('Register Student',{exact:true});
const registerByTestId=page.getByTestId('register-button');
const academyLogo=page.getByAltText('Academy Logo',{exact:true});
const registrationSuccessfulText=page.getByText('Registration Successful',{exact:true});


// Verify the elements are visible and interact with them
// verify heading
await expect(registerHeading).toBeVisible();
console.log('Student Registration heading is visible');

//Enter Full Name
if(await enterFullNameInput.isVisible()){
    console.log('Full Name Input is visible');
    await enterFullNameInput.fill('Nick');
    console.log('Full Name Input Filled');
}else{
    console.log('Full Name Input is not visible');
}

//Enter Email
if(await enterEmailInput.isVisible()){
    console.log('Email Input is visible');
    await enterEmailInput.fill('nicknocholas@gmail.com');
    console.log('Email Input Filled');
}else{
    console.log('Email Input is not visible');
}

//Enter Password
if(await enterPasswordInput.isVisible()){
    console.log('Password Input is visible');
    await enterPasswordInput.fill('password123');
    console.log('Password Input Filled');
}else{
    console.log('Password Input is not visible');

}

//identify register button by role
await expect(registerButtonByRole).toBeVisible();
console.log('Register Button is visible by role');

//identify register button by title
await expect(registerByTitle).toBeVisible();
console.log('Register Button is visible by title');

//identify register button by test id
await expect(registerByTestId).toBeVisible();
console.log('Register Button is visible by test id');   

// verify the acaemu logo is visible
await expect(academyLogo).toBeVisible();
console.log('Academy Logo is visible');

// click on register button
if(await registerButtonByRole.isEnabled()){
    console.log('Register Button is Enabled');
    await registerButtonByRole.click();
    console.log('Register Button Clicked');
}else{
    console.log('Register Button is Disabled');
}

// verify the registration successful text is visible
await expect(registrationSuccessfulText).toBeVisible();
await expect(registrationSuccessfulText).toHaveText('Registration Successful');
console.log('Registration Successful Text is visible and Verified'); 

})