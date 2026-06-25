import recipe from "./recipe";

export default interface backendResItems {
    message: string;
    statusCode: number;
    recipes: recipe[];
}