// In a shared types file e.g. types/pageProps.ts
import Ingredient from './ingredients';
import MealPrep from './mealPrep';

export interface PageProps {
    savedItems?: Ingredient[];
    setSavedItems?: (items: Ingredient[]) => void;
    savedMeals?: MealPrep;
    setSavedMeals?: (meals: MealPrep) => void;
    onSubmit?: (meals: MealPrep) => void;
}