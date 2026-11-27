import {test,expect} from '@playwright/test';

test('Add the cheapest product to cart',async({page})=>{
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  
  await page.getByRole('button',{name:'Login'}).click();
  const products = page.locator('.inventory_item');
  await expect(products).toHaveCount(6);

  const total = await products.count();

  let minPrice = Infinity;
  let minIndex = -1;

  for(let i=0;i<total;i++){
    const priceText = await products.nth(i)
        .locator('.inventory_item_price')
        .innerText();
    
    const price = Number(priceText.replace('$','').trim());

    if(price<minPrice){
        minPrice=price;
        minIndex=i;
    }

  }

  expect(minIndex).toBeGreaterThanOrEqual(0);

  const cheapestProduct = products.nth(minIndex);
  console.log(`cheapest price: $${minPrice}`);

  await cheapestProduct.getByRole('button',{name:'Add to cart'}).click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});