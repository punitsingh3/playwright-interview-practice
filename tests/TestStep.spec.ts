import {test,expect} from '@playwright/test';
test('Verify end-to-end checkout @regression', async({page})=>{
    await test.step('Login to application',async()=>{
        await page.goto('https:www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.getByRole('button',{name:'Login'}).click();
        await expect(page).toHaveURL(/inventory.html/);
    });

    await test.step('Add product to cart',async()=>{
        const product = page.locator('.inventory_item').filter({
            hasText:'Sauce Labs Backpack'
        });
    await product.getByRole('button',{name:'Add to cart'}).click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    });

    await test.step('Verify cart contents',async()=>{
        await page.locator('.shopping_cart_link').click();
        
        // verify navigation
        await expect(page).toHaveURL(/cart\.html/);

        //verify cart page readiness
        await expect(page.locator('.title')).toHaveText('Your Cart');

        //verify product count
        await expect(page.locator('.cart_item')).toHaveCount(1);

        // verify correct product
        await expect(page.locator('.cart_item .inventory_item_name')).toHaveText('Sauce Labs Backpack');
    });

    await test.step('Complete checkout',async()=>{
        await page.getByRole('button',{name:'Checkout'}).click();
        await page.locator('#first-name').fill('Test');
        await page.locator('#last-name').fill('User');
        await page.locator('#postal-code').fill('201001');
        await page.getByRole('button',{name:'Continue'}).click();
        await page.getByRole('button',{name:'Finish'}).click();
    });

    await test.step('Verify order confirmation',async()=>{
        await expect(page.locator('.complete-header'),'Order should be completed successfully').toHaveText('Thank you for your order!');
    });

});