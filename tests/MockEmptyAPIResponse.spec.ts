import { test, expect } from '@playwright/test';

import { openFlightApp } from './helpers/flightApp'

test('Verify empty flight search results',async({page})=>{
    await page.route('**/api/flights',async route =>{
        await route.fulfill({
            status:200,
            json:{
                data:[]
            }
        });
    });
    await openFlightApp(page);
    await page.getByRole('button',{name:'Search Flights'}).click();
    await expect(page.locator('#results')).toHaveText('No flights available');
})