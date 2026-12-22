import{test,expect,Locator} from '@playwright/test'


test('Single Select Drop Down ',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

  //1. select options from Dropdown(4 ways)
  const country=await page.locator('#country');
  await country.scrollIntoViewIfNeeded();
  //await country.selectOption('India');//visible text
  //await country.selectOption({value:'uk'});// by using value attribute
  //await country.selectOption({label:'India'});// by using label
  //await country.selectOption({index:3});//by using index

  //2.Check number of options
  const dropDownOptions:Locator=page.locator('#country>option');
  //await dropDownOptions.scrollIntoViewIfNeeded();
  await expect(dropDownOptions).toHaveCount(10);

  //3. check an option present in the dropdown
  // 
  
  
  






 await page.waitForTimeout(3000);
})