import {test, expect} from '@playwright/test';

test ('Handle dynamically loaded element', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/dynamic_loading/2");

    const startTime = Date.now();
    await page.getByRole('button',{name :'Start'}).click();

    await expect(page.locator('#finish h4')).toHaveText('Hello World!',{timeout:15000});
    const executionTime = Date.now() -startTime;

    console.log(`Loading time: ${executionTime/1000} seconds`);


})