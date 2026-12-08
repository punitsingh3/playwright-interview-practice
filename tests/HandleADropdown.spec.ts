import {test,expect} from '@playwright/test';

test('Handle statis dropdowm',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/dropdown');

    const dropdown = page.locator('#dropdown');
    const options = await dropdown.locator('option').allTextContents();

    console.log(options);

    await dropdown.selectOption({label:'Option 2'});

    await expect(dropdown).toHaveValue('2');
    await expect(dropdown.locator('option:checked')).toHaveText('Option 2');

    
});