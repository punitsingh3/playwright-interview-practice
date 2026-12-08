import {test,expect} from '@playwright/test';

test.describe.configure({
    retries:2
});

test.beforeAll(async()=>{
    console.log('Worker setup executed');
});

test('Demonstrate retry behavior',async({},testInfo)=>{
    console.log(`Attempt : ${testInfo.retry}`);

    //Intentionally fail the first attempt
    expect(testInfo.retry).toBeGreaterThan(0);
});

test.afterAll(async()=>{
    console.log('worker cleanup executed');
});