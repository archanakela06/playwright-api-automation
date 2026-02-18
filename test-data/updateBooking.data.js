export const updateBookingPayload = {
  firstname: "Robert",
  lastname: "Doe",
  totalprice: 150,
  depositpaid: true,
  bookingdates: {
    checkin: "2024-01-01",
    checkout: "2024-01-05"
  },
  additionalneeds: "Breakfast"
};

export const missingFirstnameUpdateBooking = {
  lastname: "Doe",
  totalprice: 150,
  depositpaid: true,
  bookingdates: {
    checkin: "2024-01-01",
    checkout: "2024-01-05"
  },
  additionalneeds: "Breakfast"
};

