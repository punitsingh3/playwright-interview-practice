import {test, expect} from '@playwright/test';

test('Verify inventory using soft assertions',async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();

    //Critical validation
    await expect(page).toHaveURL(/inventory.html/);

    //Independent validations
    await expect.soft(page.locator('.title')).toHaveText('Products');

    await expect.soft(page.locator('.shopping_cart_link')).toBeVisible();
    await expect.soft(page.locator('.product_sort_container')).toBeVisible();

    await expect.soft(page.locator('.inventory_item')).toHaveCount(6);

    console.log('All validations executed');

});

test.describe('Login Module',()=>{
    test.beforeAll(async()=>{
        console.log('Starting login test suite');
    });

    test.beforeEach(async({page})=>{
        await page.goto('https://www.saucedemo.com/');
    });

    test('verify valid login @smoke', async({page})=>{
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');

        await page.getByRole('button',{name:'Login'}).click();
        await expect(page).toHaveURL(/inventory.html/);
    });

    test('verify invalid login @regression',async({page})=>{
        await page.locator('#user-name').fill('invalid_user');
        await page.locator('#password').fill('invalid_password');

        await page.getByRole('button',{name:'Login'}).click();
        await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
    });

    test.afterEach(async({},testInfo)=>{
        console.log(`Test:${testInfo.title}`);
        console.log(`Status:${testInfo.status}`);
        console.log(`Duration:${testInfo.duration}ms`);
    });

    test.afterAll(async()=>{
        console.log('Login test suite completed');
    });
});