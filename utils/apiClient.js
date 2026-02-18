/*
1. A wrapper around playwright's "request"
2. Small class that forwards API calls

*/

// This class define -  How to call APIs

import { Base_URL } from "../config/api.config";

export class ApiClient{
    constructor(request) 
    {
        this.request = request;

    }

    // get method warpper 
    async get(endpoints, headers)
    {
        return await this.request.get(
            `${Base_URL}${endpoints}`, {
            headers:headers
        });
    }

    // post method warpper
    async post(endpoints, headers, payload)
    {
        return await this.request.post(
            `${Base_URL}${endpoints}`,{
            headers: headers,
            data: payload
        });
    }

    // Delete method warpper

    async delete(endpoints, headers)
    {
        return await this.request.delete(
            `${Base_URL}${endpoints}`,
            {
                headers: headers
            }
        );
    }

    // Put method warpper

    async put(endpoints,options)
    {
        return await this.request.put(
            `${Base_URL}${endpoints}`, 
            options
        );
    }
}