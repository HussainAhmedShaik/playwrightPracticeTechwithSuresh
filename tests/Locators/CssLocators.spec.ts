import{test,expect} from '@playwright/test'

test("Verify CSS Loactors",async({page})=>{

    await page.goto("https://www.saucedemo.com/");

    // 1.id = tag#idvalue or #idValue
    // here tagnem is input and id value is 'user-name'
    //const username=page.locator("input#user-name");
    const username=page.locator("#user-name");
    await expect(username).toBeVisible();
    await username.fill("standard_user");
    await page.waitForTimeout(1000);

    const password=page.locator('#password');
    await expect(password).toBeVisible();
    await password.fill('secret_sauce');
    await page.waitForTimeout(1000);

    //2. class- tag.classVlaue or .classValue
    //input.submit-button
    /*
    const loginButton=page.locator("input.submit-button");
    await expect(loginButton).toBeEnabled();
    await loginButton.click();
    await page.waitForTimeout(3000);
    */

    //3. tag[attribute=value]
    /*
    const loginButton=page.locator("input[name=login-button]");
    await expect(loginButton).toBeEnabled();
    await loginButton.click();
    await page.waitForTimeout(3000);
    */

    //4. tag with class and attribute- tag.classValue[attribute=value]
    /*
    const loginButton=page.locator("input.submit-button[name=login-button]");
    await expect(loginButton).toBeEnabled();
    await loginButton.click();
    await page.waitForTimeout(3000);

    */

    //4. starts with
    // tagname[attribute^=starting word value]
    /*
    const loginButton=page.locator("input[class^=submit-button]");
    await expect(loginButton).toBeEnabled();
    await loginButton.click();
    await page.waitForTimeout(3000);
    console.log(await page.url());
    */


    //5. end with
    // tagname[attribute$=end word value]
    const loginButton=page.locator("input[class$=action]");
    await expect(loginButton).toBeEnabled();
    await loginButton.click();
    await page.waitForTimeout(3000);
    console.log(await page.url());
    


    




    



});