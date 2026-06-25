export const units = [
    'g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'cup', 'oz', 'piece'
] as const;

export type Unit = (typeof units)[number];