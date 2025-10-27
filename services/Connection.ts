import {HttpMethodType} from "../@types/connection";

const BACKEND_ENDPOINT = `${process.env.NEXT_PUBLIC_API_URL}`

export async function CONNECTION( type: HttpMethodType, route:  string,data?: string, responseType?: string ) {

    const response: Response = await fetch(BACKEND_ENDPOINT+route, {
        method: type,
        cache: 'no-cache',
        headers: {
            "Content-Type": "application/json",
            'Authorization': 'Bearer ' + window.localStorage.getItem('token'),
            'Accept': 'application/json',
        },
        body: data ? data : undefined,
    })

    return {
        status: response.status,
        data: responseType ? await response.blob() : await response.json(),
        headers: response.headers
    };

}