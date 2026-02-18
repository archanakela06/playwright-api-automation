import { test, expect } from '@playwright/test';
import  { BookingAPI } from '../api/booking.api';
import { request } from 'node:http';
import { validBookingPayload } from '../test-data/booking.data';
import { validateSchema } from '../utils/schema_validator';
import { bookingSchema } from '../schemas/booking.schema';
//import  { invalidTotalPrice, missingFirstnamePayload, validBookingPayload } from '../test-data/booking.data';


test.describe("Booking API - Create - Get Booking",()=>{
    let bookingAPI;
    test.beforeEach(async ({ request }) => {
    bookingAPI = new BookingAPI(request);
  });

  test('Should create booking and reterive it by ID', async({request})=>
    {
    // Step 1 - Create a booking
      const create_booking = await bookingAPI.createBooking(validBookingPayload);
      expect(create_booking.status()).toBe(200);
      
      // Step 2 - Get booking id
      const create_booking_json = await create_booking.json();
      const bookingID = create_booking_json.bookingid;

      //console.log(bookingID)
      const get_booking_response = await bookingAPI.getaBookingByID(bookingID);
      //console.log(get_booking_response)
      
      // Step 3 - Validate resturn data matches with created data
      const get_booking_json = await get_booking_response.json()
      
      expect(get_booking_json.firstname).toBe(validBookingPayload.firstname)
      expect(get_booking_json.lastname).toBe(validBookingPayload.lastname)
      expect(get_booking_json.totalprice).toBe(validBookingPayload.totalprice)
      expect(get_booking_json.depositpaid).toBe(validBookingPayload.depositpaid)
      
    // 

    });

    test('Should validate booking response schema', async({request})=>
    {
       const create_booking = await bookingAPI.createBooking(validBookingPayload); 
       const createBody = await create_booking.json();
       const bookingID = createBody.bookingid;

       const getResponse = await bookingAPI.getaBookingByID(bookingID);
       expect(getResponse.status()).toBe(200);

       const getBody = await getResponse.json();
       expect(validateSchema(bookingSchema,getBody)).toBe(true);
       

    });
})