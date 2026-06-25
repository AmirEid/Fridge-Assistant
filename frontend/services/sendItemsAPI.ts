import reqBodyIngred from '../types/reqBodyIngred'
import backendResID from '../types/backendResID'

// Dispatches raw content parameters to the /insertItems terminal. 
// Validates successful payload receipt and drops out the job tracking signature (cache_key).

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

export default async function itemsApiCall(payload: reqBodyIngred): Promise<number> {
    const res = await fetch(`${BACKEND_URL}/insertItems`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload)
    });

    const data: backendResID = await res.json();
    console.log('Full response:', JSON.stringify(data, null, 2));

    if (!res.ok) {
        throw new Error(data.message || `StatusCode: ${data.statusCode}`)
    }
    if (data.cache_key !== null && data.cache_key !== undefined) {
    return data.cache_key;
    } else {
        throw new Error('Invalid jobID');
    }
}