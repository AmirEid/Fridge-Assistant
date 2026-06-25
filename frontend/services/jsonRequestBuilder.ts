import Ingredient from "../types/ingredients";
import MealPrep from '../types/mealPrep';

// Decouples UI states from API formatting structures 
// by assembling data parameters explicitly into backend-ready JSON contract signatures.

export default function buildRequest(savedItems: Ingredient[], savedMeals: MealPrep) {
    return {
        items: savedItems.map(item => `${item.name} ${item.quantity} ${item.unit}`),
        mealType: savedMeals.mealType,
        prepTime: savedMeals.prepTime,
        servings: savedMeals.servings
    };
}