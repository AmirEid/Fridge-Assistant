package schemas;

public class Prompt {
    private IngredientsSchema input;
    private String prompt;

    public Prompt() {
    };

    public Prompt(IngredientsSchema inputCLient) {
        this.input = inputCLient;
        this.prompt = String.format(
                """
                        You are an expert chef API. Provide a JSON response containing a JSON object with a "recipes" array of 3 distinct recipe objects based ONLY on the inputs provided.

                        The output must map perfectly to a Java list of Recipe objects.

                        ### Inputs:
                        - Available Ingredients and amounts: %s
                        - Meal Type: %s
                        - Preparation Time: %d minutes
                        - Number of people eating: %d

                        ### Response Requirements:
                        Return ONLY a valid JSON object with this exact top-level shape. Do not include any markdown formatting wrappers (like ```json), no explanations, and no introductory text.

                        The JSON array must strictly match this syntax layout:
                        {
                            "recipes":[
                                {
                                    "recipeId": 1,
                                    "title": "Recipe Title",
                                    "prepTimeMin": 20,
                                    "imageURL": "[https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500](https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500)",
                                    "desc": "Recipe description goes here",
                                    "ingredientsUsed": "Ingredients and amounts list goes here",
                                    "instructions": "Step 1 text.\\nStep 2 text.\\nStep 3 text."
                                }
                            ]
                        }

                        ### Schema Strict Rules:
                        1. "recipeId" must be a unique sequential integer starting at 1.
                        2. "prepTimeMin" must be an integer representing minutes.
                        3. "imageURL" must be a valid, high-quality image URL from a free stock site like Unsplash. Do not leave it empty or null.
                        4. "ingredientsUsed" must be a single plain text String listing the ingredients and their amounts.
                        5. "instructions" must be a single plain text String using literal escaped newline characters (\\n) to separate steps.
                        """,
                input.getItems(), input.getMealType(), input.getPrepTime(), input.getServings());
    }

    public String getPrompt() {
        return prompt;
    };
}
