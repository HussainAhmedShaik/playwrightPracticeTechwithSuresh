import{test,chromium,expect} from '@playwright/test';

test('Assignment-SauceDemo',async()=>{
    
    // Launch browser
    const browser = await chromium.launch({
    headless: false,
    args: ['--disable-features=PasswordLeakDetection']
});

    // Create a new browser context
    const context = await browser.newContext();

    // Create a new page
    const page = await context.newPage();

    await page.goto('https://www.saucedemo.com/');

    const heading=page.getByText('Swag Labs',{exact:true });
    await expect(heading).toBeVisible();
    console.log('Heading is visible');

    await expect(page).toHaveTitle('Swag Labs');
    console.log('Title is verified');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    console.log('URL is verified');

    // Username input field
    const username=page.getByRole('textbox',{ name: 'Username',exact:true });
    await expect(username).toBeVisible();
    console.log('Username input is visible');

    if(await username.isVisible()){
        console.log('Username input is visible');
       await username.fill('standard_user');
       console.log('Username input filled'); 
    }else{
        console.log('Username input is not visible');
    }
    
    // Password input field
    const password=page.getByRole('textbox',{ name: 'Password',exact:true });
    await expect(password).toBeVisible();
    console.log('Password input is visible');

    if(await password.isVisible()){
        console.log('Password input is visible');
        await password.fill('secret_sauce');
        console.log('Password input filled');
    }else{
        console.log('Password input is not visible');
    }

    // Login button
    const login=page.getByRole('button',{ name: 'Login',exact:true });
    await expect(login).toBeEnabled();
    console.log('Login button is Enabled');

    if(await login.isEnabled()){
        console.log('Login button is Enabled');
        await login.click();
        console.log('Login button clicked');
    }else{
        console.log('Login button is Disabled');
    }
    
    // Verify the URL after login
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    console.log('URL after login is verified');


    // product geading
    const productHeading=page.getByText('Products',{exact:true});
    await expect(productHeading).toBeVisible();
    console.log('Product heading is visible'); 

    await expect(productHeading).toHaveText('Products');
    console.log('Product heading text is verified');

    //product element
    // sauce bike light
    const sauceBikeLight=page.getByText('Sauce Labs Bike Light',{exact:true});
    await expect(sauceBikeLight).toBeVisible();
    console.log('Sauce Labs Bike Light is visible');

    await expect(sauceBikeLight).toHaveText('Sauce Labs Bike Light');
    console.log('Sauce Labs Bike Light text is verified');

    await sauceBikeLight.click();
    console.log('Sauce Labs Bike Light clicked');

    // Verify the URL after clicking on Sauce Labs Bike Light
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=0');
    console.log('URL after clicking on Sauce Labs Bike Light is verified');

    // Verify the product name on the product details page
    const productName=page.getByText('Sauce Labs Bike Light',{exact:true});
    await expect(productName).toBeVisible();
    console.log('Product name is visible');

    await expect(productName).toHaveText('Sauce Labs Bike Light');
    console.log('Product name text is verified');
    
    // Verify the product description on the product details page
    const productDescription=page.getByText('A red light isn\'t the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.',{exact:true});
    await expect(productDescription).toBeVisible();
    console.log('Product description is visible');
    await expect(productDescription).toHaveText('A red light isn\'t the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.');
    console.log('Product description text is verified');

    // Verify the product price on the product details page
    const productPrice=page.getByText('$9.99',{exact:true});
    await expect(productPrice).toBeVisible();
    console.log('Product price is visible');
    await expect(productPrice).toHaveText('$9.99');
    console.log('Product price text is verified');
        
    // Declare Add to Cart button
const addToCartButton = page.getByRole('button', {name: 'Add to cart', exact: true});

// Declare Remove button
const removeButton = page.getByRole('button', {name: 'Remove', exact: true});

// Verify Add to Cart button before clicking
await expect(addToCartButton).toBeVisible();
console.log('Add to Cart button is visible');

await expect(addToCartButton).toHaveText('Add to cart');
console.log('Add to Cart button text is verified');

await expect(addToCartButton).toBeEnabled();
console.log('Add to Cart button is enabled');

// Click Add to Cart button
if (await addToCartButton.isEnabled()) {
    await addToCartButton.click();
    console.log('Add to Cart button clicked');
} else {
    console.log('Add to Cart button is not enabled');
}

// Verify Remove button after clicking
await expect(removeButton).toBeVisible();
console.log('Remove button is visible after clicking Add to Cart');

await expect(removeButton).toHaveText('Remove');
console.log('Remove button text is verified');

// Verify Add to Cart button is no longer visible
await expect(addToCartButton).not.toBeVisible();
console.log('Add to Cart button is no longer visible');

// click on the cart symbol
const cartSymbol =page.getByTestId('shopping-cart-link');
await cartSymbol.click();

//cart page
const yourCartTitile=page.getByText('Your Cart',{exact:true});
await expect(yourCartTitile).toHaveText('Your Cart');
console.log('Your cart Title is visisble');

// checkout button
const checkoutButton=page.getByRole('button',{name:'Checkout',exact:true});
await expect(checkoutButton).toBeVisible();
console.log('Check Out Button is Visisbile');
await expect(checkoutButton).toBeEnabled();
console.log('Checkout Button is Enabled');

if(await checkoutButton.isEnabled){
    await checkoutButton.click();
    console.log('Checkout Button is Clicked')
}else{
    console.log('CheckOut Button is Not Clicked');
}

    











    
   



  






});