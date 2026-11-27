import {test,expect} from '@playwright/test';


test('Add specific product to cart', async({page})=>{
    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();

    const product = page.locator('.inventory_item')
    .filter({hasText: 'Sauce Labs Backpack'});

    await expect(product).toHaveCount(1);

    await product.getByRole('button',{name:'Add to cart'}).click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});
