import { authData } from "../test-data/auth.data";



export async function createAuthToken(bookingAPI) {
    const response = await bookingAPI.createToken(authData)

    const body = await response.json();
    return body.token;

};

