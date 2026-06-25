import { Unit } from '../constants/units';

export default interface Ingredient {
    index: number;
    name: string;
    quantity: number;
    unit: Unit;
}