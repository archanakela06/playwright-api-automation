import {test, expect } from '@playwright/test';
import { BookingAPI } from '../api/booking.api';
import { authData } from '../test-data/auth.data.js'

let bookingAPI;
test.beforeEach(async ({ request }) => 
    {
    bookingAPI = new BookingAPI(request);
    });

test('Should generate auth token ', async ()=> {
    const response = await bookingAPI.createToken(authData);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.token).toBeDefined();
    
    expect(typeof body.token).toBe('string');

})
