export const validBookingPayload = {
  firstname: "John",
  lastname: "Doe",
  totalprice: 150,
  depositpaid: true,
  bookingdates: {
    checkin: "2024-01-01",
    checkout: "2024-01-05"
  },
  additionalneeds: "Breakfast"
};


export const missingFirstnamePayload = {
  lastname: "Doe",
  totalprice: 150,
  depositpaid: true,
  bookingdates: {
    checkin: "2024-01-01",
    checkout: "2024-01-05"
  },
  additionalneeds: "Breakfast"
};


export const invalidTotalPrice = {
  firstname: "John",
  lastname: "Doe",
  totalprice: 'Invalid-price',
  depositpaid: true,
  bookingdates: {
    checkin: "2024-01-01",
    checkout: "2024-01-05"
  },
  additionalneeds: "Breakfast"
};