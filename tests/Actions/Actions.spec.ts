import{test,expect,Locator} from '@playwright/test'
//TextInput/Text Box/Input Box
test("Text Input Actions in Playwright",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

   const textBox:Locator= page.locator('#name');
   await expect(textBox).toBeVisible();
   await expect(textBox).toBeEnabled();
    const maxLength:string |null = await textBox.getAttribute("maxlength");//return the value of maxlength attribute of element
   expect(maxLength).toBe("15");
   console.log(maxLength);
   
   await textBox.fill("John Canedy");

   //console.log("text contenr of FirstName : ",await textBox.textContent());
   // above statemnet returns empty
   const enteredValue:string=await textBox.inputValue()
   console.log("Input Value of FirstName : ",enteredValue); //this return input value of text box
   expect(enteredValue).toBe("John Canedy");

   await page.waitForTimeout(3000);

});

//Radio button
test("Radio Button Actions in Playwright",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const maleRadio=page.locator('#male');
    await expect(maleRadio).toBeVisible();
    await expect(maleRadio).toBeEnabled();
    expect(await maleRadio.isChecked()).toBe(false);
    expect(maleRadio).not.toBeChecked();

    await maleRadio.check();//select radio button
    expect(await maleRadio.isChecked()).toBe(true);
    expect(maleRadio).toBeChecked();

  

   await page.waitForTimeout(3000);

});

//checkbox Actions

test.only("CheckBox Actions in Playwright",async({page})=>{

    test.setTimeout(60000);

    await page.goto("https://testautomationpractice.blogspot.com/");

    //1. select specific check box(sunday) using getByLabel and assert
    const sundayCheckBox:Locator=page.getByLabel('Sunday');
    //await sundayCheckBox.check();
    //await expect(sundayCheckBox).toBeChecked();

    //2. select all the checkboxes and assert each is checked
    const days:string[]=['Sunday','Monday','Tuesday','wednesday','Thursday','Friday','Saturday'];    

    const checkBoxes:Locator[]=days.map(index=>page.getByLabel(index));
    expect(checkBoxes.length).toBe(7);

    //3. select all the chekcboxes and assert
    /*
    for(const checkbox of checkBoxes){
        await checkbox.check();
        await expect(checkbox).toBeChecked();
    }

    await page.waitForTimeout(5000);
    

    //4. uncheck last 3 checkboxes and assert
    for(const checkbox of checkBoxes.slice(-3)){
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
    }

    //5. Toggle checkboex:select the checkbox which is unselect and unselect the bxes which are selected
    
    for(const checkbox of checkBoxes){

        if(await checkbox.isChecked()){
        // only if not checked
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
        await page.waitForTimeout(3000);
    }else{
        //if checked
        await checkbox.check();
        await expect(checkbox).toBeChecked();
        await page.waitForTimeout(3000);

    }   

    }
    */

    //6.ramdomly select checkboxes(1,3,6) and asset
    /*
    const indexs:number[]=[1,3,6];

    for(const i of indexs)
    {
        await checkBoxes[i].check();
        await expect(checkBoxes[i]).toBeChecked();
    }
    */

    //7. select the checkbox based on value
    const weekName:string="Friday";

    for(const label of days){

        if(label.toLocaleLowerCase()===weekName.toLocaleLowerCase()){
           const checkbox= page.getByLabel(label);
           checkbox.check();
           await expect(checkbox).toBeChecked();

        }

    }

    
   await page.waitForTimeout(5000);

});


