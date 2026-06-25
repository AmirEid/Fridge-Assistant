package schemas;

import com.google.gson.annotations.SerializedName;

public class Recipe {

    @SerializedName("recipeId")
    private int recipeId;

    @SerializedName("title")
    private String title;

    @SerializedName("prepTimeMin")
    private int prepTimeMin;

    @SerializedName("imageURL")
    private String imageURL;

    @SerializedName("desc")
    private String desc;

    @SerializedName("ingredientsUsed")
    private String ingredientsUsed;

    @SerializedName("instructions")
    private String instructions;

    public Recipe() {}

    public Recipe(int recipeId, String title, int prepTimeMin, int cookingTimeMin, int totalTimeMin, 
                  String imageURL, String desc, String ingredientsUsed, String instructions) {
        this.recipeId = recipeId;
        this.title = title;
        this.prepTimeMin = prepTimeMin;
        this.imageURL = imageURL;
        this.desc = desc;
        this.ingredientsUsed = ingredientsUsed;
        this.instructions = instructions;
    }

    public int getRecipeId() {
        return recipeId;
    }

    public void setRecipeId(int recipeId) {
        this.recipeId = recipeId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public int getPrepTimeMin() {
        return prepTimeMin;
    }

    public void setPrepTimeMin(int prepTimeMin) {
        this.prepTimeMin = prepTimeMin;
    }

    public String getImageURL() {
        return imageURL;
    }

    public void setImageURL(String imageURL) {
        this.imageURL = imageURL;
    }

    public String getDesc() {
        return desc;
    }

    public void setDesc(String desc) {
        this.desc = desc;
    }

    public String getIngredientsUsed() {
        return ingredientsUsed;
    }

    public void setIngredientsUsed(String ingredientsUsed) {
        this.ingredientsUsed = ingredientsUsed;
    }

    public String getInstructions() {
        return instructions;
    }

    public void setInstructions(String instructions) {
        this.instructions = instructions;
    }

    public boolean isValid() {
        return recipeId > 0 &&
               title != null && !title.trim().isEmpty() &&
               prepTimeMin >= 0 &&
               imageURL != null && !imageURL.trim().isEmpty() &&
               desc != null && !desc.trim().isEmpty() &&
               ingredientsUsed != null && !ingredientsUsed.isEmpty() &&
               instructions != null && !instructions.trim().isEmpty();
    }
    @Override
    public String toString() {
        return "Recipe{" +
                "recipeId=" + recipeId +
                ", title='" + title + '\'' +
                ", prepTimeMin=" + prepTimeMin +
                ", imageURL='" + imageURL + '\'' +
                ", desc='" + desc + '\'' +
                ", ingredientsUsed='" + ingredientsUsed + '\'' +
                ", instructions='" + instructions + '\'' +
                '}';
    }
}