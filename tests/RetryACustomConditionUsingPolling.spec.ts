import {test,expect} from '@playwright/test';

test('Verify asynchronous booking confirmation',async()=>{
    const startTime = Date.now();

    function getBookingStatus():string{
        const elapsedTime = Date.now()-startTime;

        return elapsedTime>=5000 ? 'CONFIRMED' : 'PENDING';
    }

    await expect.poll(()=>{
        const status = getBookingStatus();
        console.log(`Current status : ${status}`);

        return status;
    }, {timeout:15000, intervals:[100,2000]

    }).toBe('CONFIRMED');
});