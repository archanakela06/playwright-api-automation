import { test, expect } from '@playwright/test';
import  { BookingAPI } from '../api/booking.api';
import  { invalidTotalPrice, missingFirstnamePayload, validBookingPayload } from '../test-data/booking.data';
import { request } from 'node:http';


test.describe('Booking API - Create Booking',()=>{

    let bookingAPI;
    test.beforeEach(async ({ request }) => {
    bookingAPI = new BookingAPI(request);
  });
    test ('should create booking successfully with valid payload ', async ({request})=>{
    
        // Arrange - Initialize API Layer
        // const bookingAPI = new BookingAPI(request)
        // Act: Send POST request to create booking
        const response = await bookingAPI.createBooking(validBookingPayload)
        // Assert 1: Validate HTTP status code
        expect(response.status()).toBe(200);

        // Parse response body
        const responsBody = await response.json();

        // Assert 2: Validate response structure
        expect(responsBody).toHaveProperty('bookingid');
        expect(responsBody).toHaveProperty('booking');

        // Assert 3: Validate returned data matches sent payload
        expect(responsBody.booking.firstname).toBe(validBookingPayload.firstname);
        expect(responsBody.booking.lastname).toBe(validBookingPayload.lastname);
        expect(responsBody.booking.totalprice).toBe(validBookingPayload.totalprice);

    });
 
    test('Should fail when firstname is missing', async({request})=>{
        //const bookingAPI = new BookingAPI(request)
        const response = await bookingAPI.createBooking(missingFirstnamePayload);

        // Assert 1 - Status code should be 400 bad request
        expect(response.status()).toBe(500)

        // Assert 2 - Response text should be Internal Server Error
        const resTest = await response.text();
        expect(resTest).toContain("Internal Server Error")

    });

    test('Should convert invalid totalprice value to null',async({request})=>{
    /*
    As per resfull booker contract it does allow to create booking with 
    totalprice value as not number

    */
        const respons = await bookingAPI.createBooking(invalidTotalPrice);
        // Assert 1 - Status code should be 200
        expect(respons.status()).toBe(200)

        const responseBody = await respons.json()
        //console.log(responseJson)
        // Assert 2 - totalprice value should be null
        expect(responseBody.booking.totalprice).toBeNull();
    })
});




