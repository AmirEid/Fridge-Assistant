import { useState, useEffect } from 'react';
import Ingredient from '../types/ingredients';
import MealPrep from '../types/mealPrep';
import buildRequest from '../services/jsonRequestBuilder';
import reqBody from '../types/reqBodyIngred'
import itemsApiCall from '../services/sendItemsAPI';
import recipe from '../types/recipe';
import pollRecipes from '../services/getRecAPI'
const RETRIES = parseInt(process.env.EXPO_PUBLIC_RETRIES ?? '10', 10);

// Implements the primary multi-stage state machine. Transforms frontend model layouts into 
// backend contracts via jsonRequestBuilder, invokes immediate payload submission, captures 
// the incoming transaction ID (cache_key), and handshakes immediately with an iterative 
// polling routine until recipes resolve.

export default function useSubmit(savedItems: Ingredient[]){
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [recipes, setRecipes] = useState<recipe[] | null>(null);
    //To be removed later, just for test, maybe save it and do comparison in if statement
    var jobId: number;
    useEffect(() => {
        if (error){
            setRecipes(null);
            setTimeout(() => {
            setError(null);
            }, 3000);
        }
    })

    const handleSubmit = async (currentMeals: MealPrep) => {
        setIsLoading(true);
        if (recipes){ setRecipes(null);}
        try{
            if (!jobId) {
                const payload: reqBody = buildRequest(savedItems, currentMeals);
                console.log(payload);
                jobId = await itemsApiCall(payload);
                console.log(jobId);
            }
            const recipesReceived: recipe[] = await pollRecipes(jobId, RETRIES);
            setRecipes(recipesReceived);
        } catch (err: any ){
            console.error("backend error: ", err.message);
            setError(err.message || "Backend ERROR");
        } finally {
                setIsLoading(false);
            }
        }
        return {handleSubmit, isLoading, error, recipes, setRecipes};
    };