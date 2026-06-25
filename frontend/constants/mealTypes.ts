export const meals = [
    "Breakfast", "Lunch", "Dinner", "Brunch", "Aperitivo", "Craves"
] as const;

export type Meal = (typeof meals)[number];