package schemas;

import java.util.List;

import com.google.gson.annotations.SerializedName;

public class Recipes {
    @SerializedName("recipes")
    private List<Recipe> recipes;

    private String error;

    public Recipes(){}

    public Recipes(List<Recipe> recipes){
        this.recipes = recipes;
    }

    public Recipes(String error){
        this.error = error;
    }

    public List<Recipe> getRecipes(){ return recipes; }

    public boolean hasError() { return error != null; }
    public String getError() { return error; }

}
