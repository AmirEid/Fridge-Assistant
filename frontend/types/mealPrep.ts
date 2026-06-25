import { Meal } from '../constants/mealTypes'

export default interface MealPrep {
    mealType: Meal;
    prepTime: number;
    servings: number;
}