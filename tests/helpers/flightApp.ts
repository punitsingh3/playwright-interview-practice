import type {Page} from '@playwright/test';

export async function openFlightApp(page:Page){
    await page.route('https://flight-test.example',async route =>{
        await route.fulfill({
            contentType:'text/html',
            body:`
            <h1>Flight Search</h1>

                    <button id="search">
                        Search Flights
                    </button>

                    <p id="loading" hidden>
                        Loading flights...
                    </p>

                    <div id="results"></div>

                    <script>

                        document.querySelector('#search')
                            .onclick = async () => {

                            const loading =
                                document.querySelector('#loading');

                            const results =
                                document.querySelector('#results');

                            loading.hidden = false;

                            results.textContent = '';

                            try {

                                const response =
                                    await fetch('/api/flights');

                                if (!response.ok) {

                                    throw new Error(
                                        'Service unavailable'
                                    );

                                }

                                const body =
                                    await response.json();

                                results.textContent =
                                    body.data.length
                                    ? body.data.map(
                                        flight => flight.flightNumber
                                    ).join(', ')
                                    : 'No flights available';

                            } catch (error) {

                                results.textContent =
                                    'Unable to search flights';

                            } finally {

                                loading.hidden = true;

                            }

                        };

                    </script>
            `
        });
    });

    await page.goto('https://flight-test.example/');
}