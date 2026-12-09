
import { test, expect } from '@playwright/test';

import { openFlightApp } from './helpers/flightApp';

test('Verify slow flight search API', async ({ page }) => {

    await page.route('**/api/flights', async route => {

        await new Promise(resolve =>
            setTimeout(resolve, 5000)
        );

        await route.fulfill({

            status: 200,

            json: {
                data: [
                    { flightNumber: 'LH760' }
                ]
            }

        });

    });

    await openFlightApp(page);

    await page.getByRole('button', {
        name: 'Search Flights'
    }).click();

    await expect(page.locator('#loading'))
        .toBeVisible();

    await expect(page.locator('#results'))
        .toHaveText('LH760', {
            timeout: 10000
        });

    await expect(page.locator('#loading'))
        .toBeHidden();

});
  