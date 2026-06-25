package routes;
import java.util.concurrent.CompletableFuture;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import com.google.gson.Gson;
import schemas.IngredientsSchema;
import schemas.Prompt;
import service.AIConnection;
import schemas.Recipes;
import responses.RecipesRes;
import service.CacheMem;

public class ItemsRoute implements HttpHandler {
    private AIConnection aiConnection;
    private Gson json = new Gson();
    private CacheMem cache;

    public ItemsRoute(AIConnection aiConnection, CacheMem cache) {
        this.aiConnection = aiConnection;
        this.cache = cache;
    }

    @Override
    public void handle(HttpExchange exchange) throws IOException {
        try {
            if (!exchange.getRequestMethod().equalsIgnoreCase("POST")) 
            {
                exchange.sendResponseHeaders(405, -1);
                return;
            }
            String body;
            try (InputStream obj = exchange.getRequestBody()){
                body = new String(obj.readAllBytes(), StandardCharsets.UTF_8);
            }
            IngredientsSchema request = json.fromJson(body, IngredientsSchema.class);
            if (request == null || !request.isValid()) {
                RecipesRes res = new RecipesRes("Invalid request payload. Required fields: items, mealType, prepTime, servings.", 400, null);
                exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
                exchange.sendResponseHeaders(400, res.getResBytes(json).length);
                try (OutputStream obj = exchange.getResponseBody()) {
                    obj.write(res.getResBytes(json));
                    obj.flush();
                }
                return;
            }
            System.out.println("Request is received...");
            Prompt prompt = new Prompt(request);
            int jobId = prompt.getPrompt().hashCode() & Integer.MAX_VALUE;
            System.out.println(jobId);
            System.out.println("Prompt is created...");
            this.aiConnection.generateRecipes(prompt, this.cache, jobId).whenComplete((recipes, error) -> {
                if (error != null) {
                    System.err.println("Error generating recipes: " + error.getMessage());
                    cache.setCache(jobId, new Recipes("Error generating recipes: " + error.getMessage()));

                }
            });
            System.out.println("Waiting for AI response...");
            RecipesRes res = new RecipesRes("Job has been sent to AI", 202, jobId);
            exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
            exchange.sendResponseHeaders(202, res.getResBytes(json).length);
            try (OutputStream obj = exchange.getResponseBody()){
                obj.write(res.getResBytes(json));
                obj.flush();
            }
        } catch (Exception e) {
            RecipesRes res = new RecipesRes("Internal server error: " + e.getMessage(), 500, null);
            exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
            exchange.sendResponseHeaders(500, res.getResBytes(json).length);
            try (OutputStream obj = exchange.getResponseBody()) {
                obj.write(res.getResBytes(json));
                obj.flush();
            }
        }
    }
}