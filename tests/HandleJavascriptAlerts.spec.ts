import {test,expect} from '@playwright/test';
 test('Handle Javascript dialog',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    // Accept alert
    page.once('dialog',dailog=>dailog.accept());
    await page.getByRole('button',{name:'Click for JS Alert', exact:true}).click();

    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');

    // Dismiss confirmation
    page.once('dialog', dialog=>dialog.dismiss());
    await page.getByRole('button',{name:'Click for JS Confirm'}).click();

    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

    //Enter text in promt
    page.once('dialog',dialog=>dialog.accept('Playwright'));
    await page.getByRole('button',{name:'Click for JS Prompt'}).click();

    await expect(page.locator('#result')).toHaveText('You entered: Playwright');

 });