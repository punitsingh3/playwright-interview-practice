import { test, expect } from '@playwright/test';

import { openFlightApp } from './helpers/flightApp'

test('Verify server error handling',async({page})=>{
    await page.route('**/api/flights',async route =>{
        await route.fulfill({
            status:500,
            json:{
                message:'Internal server error'
            }
        });
    });
    await openFlightApp(page);

    await page.getByRole('button',{name:'Search Flights'}).click();

    await expect(page.locator('#results')).toHaveText('Unable to search flights');
    await expect(page.locator('#loading')).toBeHidden();

});

test('Verify network failure handling',async({page})=>{
    await page.route('**/api/flights',async route=>{
        await route.abort('failed');
    });

    await openFlightApp(page);

    await page.getByRole('button',{name:'Search Fligths'}).click();
    await expect(page.locator('#results')).toHaveText('Unable to search flights');
    await expect(page.locator('#loading')).toBeHidden();
    
})