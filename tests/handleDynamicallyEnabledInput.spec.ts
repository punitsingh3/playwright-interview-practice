import {test,expect} from '@playwright/test';

test('Handle dynamically enabled input',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/dynamic_controls');

    const input = page.locator('#input-example input');
    await expect(input).toBeDisabled();

     await page.getByRole('button', {name: 'Enable',exact: true}).click();
    await expect(input).toBeEditable({timeout:15000});

    await input.fill('Playwright Automation');
    await expect(input).toHaveValue('Playwright Automation');

})