
import { test, expect } from '@playwright/test';

test('Verify ascending price sorting', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name')
        .fill('standard_user');

    await page.locator('#password')
        .fill('secret_sauce');

    await page.getByRole('button', {
        name: 'Login'
    }).click();

    await page.locator('.product_sort_container')
        .selectOption('lohi');

    const priceLocator = page.locator(
        '.inventory_item_price'
    );

    await expect(priceLocator).toHaveCount(6);

    await expect.poll(async () => {

        const priceTexts =
            await priceLocator.allTextContents();

        const actualPrices = priceTexts.map(price =>
            Number(price.replace('$', '').trim())
        );

        const expectedPrices = [...actualPrices]
            .sort((a, b) => a - b);

        return actualPrices.length === 6 &&
            actualPrices.every((price, index) =>
                Number.isFinite(price) &&
                price === expectedPrices[index]
            );

    }).toBe(true);

    console.log(
        await priceLocator.allTextContents()
    );
});
  