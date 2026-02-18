

export async function createTestBooking(bookingAPI, payload) {
    const response = await bookingAPI.createBooking(payload);
    const body = await response.json();
    return body.bookingid
    
}