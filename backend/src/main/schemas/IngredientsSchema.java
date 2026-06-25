package schemas;

import java.util.List;
import com.google.gson.annotations.SerializedName;
import java.util.Objects;

public class IngredientsSchema {

    @SerializedName("items")
    private List<String> items;

    @SerializedName("mealType")
    private String mealType;

    @SerializedName("prepTime")
    private int prepTime;

    @SerializedName("servings")
    private int servings;

    // 2. (Crucial for Gson)
    public IngredientsSchema() {
    }

    public IngredientsSchema(List<String> items, String mealType, int prepTime, int servings) {
        this.items = items;
        this.mealType = mealType;
        this.prepTime = prepTime;
        this.servings = servings;
    }

    public List<String> getItems() {
        return items;
    }

    public void setItems(List<String> items) {
        this.items = items;
    }

    public String getMealType() {
        return mealType;
    }

    public void setMealType(String mealType) {
        this.mealType = mealType;
    }

    public int getPrepTime() {
        return prepTime;
    }

    public void setPrepTime(int prepTime) {
        this.prepTime = prepTime;
    }

    public int getServings() {
        return servings;
    }

    public void setServings(int servings) {
        this.servings = servings;
    }

    public boolean isValid() {
        return items != null && !items.isEmpty() &&
                items.stream().allMatch(item -> item != null && !item.trim().isEmpty()) &&
                mealType != null && !mealType.isEmpty() &&
                prepTime > 0 && servings > 0;
    }
}