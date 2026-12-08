import {test,expect} from '@playwright/test';

test('Handle multiple tabs',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/windows');

    const[newPage]= await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('link',{name:'Click Here'}).click()
    ]);

    await expect(newPage.getByRole('heading',{name:'New Window'})).toBeVisible();
    console.log(await newPage.title());

    await newPage.close();

    expect(page.isClosed()).toBe(false);
    await expect(page.getByRole('heading',{name:'Opening a new window'})).toBeVisible();

});