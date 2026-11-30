
import { test, expect } from '@playwright/test';

test('Synchronize API and UI', async ({ page }) => {

    await page.route('https://example.com/', async route => {

        await route.fulfill({
            contentType: 'text/html',
            body: `
                <button onclick="searchFlights()">
                    Search Flights
                </button>

                <div id="results"></div>

                <script>
                    async function searchFlights() {
                        const response = await fetch('/api/flights');
                        const data = await response.json();

                        document.getElementById('results')
                            .textContent = data[0].flightNumber;
                    }
                </script>
            `
        });
    });

    await page.route('**/api/flights', async route => {

        // Intentionally simulate backend latency.
        await new Promise(resolve =>
            setTimeout(resolve, 3000)
        );

        await route.fulfill({
            status: 200,
            json: [
                { flightNumber: 'LH760' }
            ]
        });
    });

    await page.goto('https://example.com/');

    const [response] = await Promise.all([

        page.waitForResponse(response =>
            response.url().includes('/api/flights') &&
            response.request().method() === 'GET'
        ),

        page.getByRole('button', {
            name: 'Search Flights'
        }).click()
    ]);

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data[0].flightNumber).toBe('LH760');

    await expect(page.locator('#results'))
        .toHaveText('LH760');
});
  