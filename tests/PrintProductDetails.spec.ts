import{test,expect} from '@playwright/test';

test('Print product details',async({page})=>{
    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');

    await page.getByRole('button',{name:'Login'}).click();

    const products =page.locator('.inventory_item');
    await expect(products).toHaveCount(6);

    const total = await products.count();
    console.log(`Total products:${total}`);

    for(let i=0;i<total;i++){
        const product = products.nth(i);

        const name = await product.locator('.inventory_item_name').innerText();

        const price = await product.locator('.inventory_item_price').innerText();

        console.log(`${name}:${price}`);
    }


})