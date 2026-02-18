import { test, expect } from '@playwright/test';
import { BookingAPI } from '../api/booking.api';
import { validBookingPayload } from '../test-data/booking.data';
import { authData } from '../test-data/auth.data.js'
import { createTestBooking } from '../utils/createBooking_helper.js';
import { createAuthToken } from '../utils/auth_token_helper.js';

let bookingAPI
let token

test.beforeEach(async ({request})=>{
    bookingAPI = new BookingAPI(request);
    token = await createAuthToken(bookingAPI);
});

test('Should delete a booking successfully', async()=>{

    // Getting bookingID from createBooking_helper file
    const bookingID = await createTestBooking(bookingAPI, validBookingPayload);

    // Delete booking
    const deleteResponse = await bookingAPI.deleteBooking(bookingID,token);

    //console.log(deleteResponse)

    // Assert delete status
    expect(deleteResponse.status()).toBe(201)

    // Get Booking by bookingID
    const getresponse = await bookingAPI.getaBookingByID(bookingID)

    // Assert booking status code
    expect(getresponse.status()).toBe(404);
})