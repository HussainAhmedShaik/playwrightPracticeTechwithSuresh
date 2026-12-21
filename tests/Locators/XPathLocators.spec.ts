import{test,expect,Locator} from '@playwright/test'

test("Xpath Locators Demo ",async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
    await page.waitForTimeout(2000);

    //Absolute Xpath
    const absolutelogo:Locator=page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");
    await expect(absolutelogo).toBeVisible();

    //Rel Xpath
    const relativeLogo:Locator=page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(relativeLogo).toBeVisible();

    //2. constains() function
    const products:Locator=page.locator("//h2/a[contains(@href,'computer')]");
    const productsCounts:number=await products.count();
    console.log("No of Products : ",productsCounts);
    await expect(productsCounts).toBeGreaterThan(0);

    //console.log(await products.textContent()); //error :stric mode violation
    
    const firstProduct=await products.first().textContent();
    console.log("First Product :",firstProduct);


    const lastProduct=await products.last().textContent();
    console.log("Last Product :",lastProduct);

    const nthProduct=await products.nth(1).textContent();
    console.log("Nth Product :",nthProduct);

    const productTitiles:string[]=await products.allTextContents();
    console.log("All product Titiles : ",productTitiles);

    for(let pt of productTitiles){
        console.log(pt);
    }

    //start with
    const buildingProducts:Locator=page.locator("//h2/a[starts-with(@href,'/build')]");//returns multiple elements
    const count:number=await buildingProducts.count()
    expect(count).toBeGreaterThan(0);


    //text functiom
    
    







});