import {test,expect} from '@playwright/test';
import { openFlightApp } from './helpers/flightApp';

test('Mock successfull flight search',async({page})=>{
    await page.route('**/api/flight',async route=>{
        await route.fulfill({
            status:200,
            json:{
                data:[
                    {flightNumber:'LH760'},
                    {flightNumber:'LH761'}
                ]
            }
        })
    })
    await openFlightApp(page);
    await page.getByRole('button',{name:'Search Flights'}).click();
    await expect(page.locator('#results')).toHaveText('LH760,LH761');
})