import { test, expect } from '@playwright/test';
import { BookingAPI } from '../api/booking.api';
import { validBookingPayload } from '../test-data/booking.data';
import { updateBookingPayload, missingFirstnameUpdateBooking } from '../test-data/updateBooking.data.js';
import { authData, invalidToken } from '../test-data/auth.data.js'
import { createTestBooking } from '../utils/createBooking_helper.js';
import { createAuthToken } from '../utils/auth_token_helper.js';

let bookingAPI
let token

test.beforeEach(async ({request})=>{
    bookingAPI = new BookingAPI(request);
    token = await createAuthToken(bookingAPI);
});


test('Should update booking', async()=>{
    const bookingID = await createTestBooking(bookingAPI, validBookingPayload)

    const updateResponse = await bookingAPI.updateBooking(
        bookingID, updateBookingPayload, token
    );
    expect(updateResponse.status()).toBe(200);

    const update_json = await updateResponse.json();

    expect(update_json.firstname).toBe(updateBookingPayload.firstname)
})


test('Should fail to update booking without token', async()=>
    {
        const bookingID = await createTestBooking(bookingAPI, validBookingPayload)

        // Passing token value as null
        const updateResponse = await bookingAPI.updateBooking(
            bookingID, updateBookingPayload, null
        );

        expect(updateResponse.status()).toBe(403)
})

test('Should fail to update booking with invalid token value', async()=>
{
    const bookingID = await createTestBooking(bookingAPI, validBookingPayload)

    const updateResponse = await bookingAPI.updateBooking(
        bookingID, updateBookingPayload,invalidToken
    );
     expect(updateResponse.status()).toBe(403)
})

test('Should fail to update booking with missing required firstname', async()=>
{
    const bookingID = await createTestBooking(bookingAPI, validBookingPayload)

    const updateResponse = await bookingAPI.updateBooking(
        bookingID, missingFirstnameUpdateBooking ,token
    );
     expect(updateResponse.status()).toBe(400) 
})