// This class define - What booking actions exist
// Booking endpoints , headers 

import { ApiClient } from "../utils/apiClient";

export class BookingAPI
{
    constructor(request)
    {
        this.client = new ApiClient(request);
        this.endpoints = '/booking';
        this.headers = {
            'Content-Type': 'application/json'
        };
    };

    async createBooking(payload)
    {
        return await this.client.post(
            this.endpoints,
            this.headers,
            payload
        );
    };

    async getaBookingByID(bookingid)
    {
        return await this.client.get(this.endpoints+`/${bookingid}`,
            this.headers
        );

    };

    async createToken(authdata)
    {
        return await this.client.post('/auth',{}, authdata);
    }

    async deleteBooking(bookingid, token)
    {
        const headers = 
        {   
            'Content-Type': 'application/json',
            'Cookie': `token=${token}`
        };
        
        return await this.client.delete(this.endpoints+`/${bookingid}`,
            headers
        );
    }

    async updateBooking(bookingID,payload, token)
    {
        const headers = 
        {   
            'Content-Type': 'application/json',
            'Cookie': `token=${token}`
        };
        
        return await this.client.put(this.endpoints+`/${bookingID}`,
            {
                headers,
                data: payload
            }
           
        );
    }
    

}