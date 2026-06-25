package responses;
import java.util.List;
import com.google.gson.annotations.SerializedName;
import com.google.gson.Gson;
import schemas.Recipe;

public class RecipesRes {
    @SerializedName("message")
    private String message;
    @SerializedName("status_code")
    private int statusCode;
    @SerializedName("recipes")
    private List<Recipe> recipes;
    @SerializedName("cache_key")
    private Integer cacheKey = null;

    public RecipesRes(){}

    public RecipesRes(List<Recipe> lista){
        this.message = "Recipes generated successfully.";
        this.statusCode = 200;
        this.recipes = lista;   
    }

    public RecipesRes(String message, int statusCode, Integer key){
        this.message = message;
        this.statusCode = statusCode;
        this.recipes = null;   
        this.cacheKey = key;
    }

    public byte[] getResBytes(Gson json){
        String jsonRes = json.toJson(this);
        return jsonRes.getBytes();
    }
}
