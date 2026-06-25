import backendResItems from "../types/backendResItems";
import recipe from '../types/recipe';

// Implements an asynchronous exponential retry strategy targeting the /getItems route. 
// Intercepts HTTP 202 response codes to trigger recursive delays if processing continues, 
// eventually converting clean records into native objects or dropping standard error blocks on 
// timeout boundaries.

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;
const delay = (mSec: number) => new Promise((resolve) => (setTimeout(resolve, mSec)));

export default async function pollRecipes(jobId: number, RETRIES: number): Promise<recipe[]> {
    
    if (RETRIES <= 0) {
        throw new Error("Timedout, please retry");
    }
    
    const res = await fetch(`${BACKEND_URL}/getItems`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({jobId})
    });

    const data: backendResItems = await res.json();

    if (res.status === 202) {
        console.log("AI is still processing. Retrying route in 3 seconds...");
        await delay(5000);
        return pollRecipes(jobId, RETRIES - 1);
    }

    if (!res.ok) {
        throw new Error(data.message || `StatusCode: ${data.statusCode}`)
    }
    if (data && data.recipes) {
        return data.recipes;
    } else {
        throw new Error (" Invalid data ");
    }
}