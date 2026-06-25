package routes;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import java.io.IOException;
import service.CacheMem;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import com.google.gson.Gson;
import schemas.JobId;
import schemas.Recipes;
import responses.RecipesRes;
import java.io.OutputStream;

public class GetItems implements HttpHandler {
    private CacheMem cache;
    private Gson json = new Gson();

    public GetItems(CacheMem cache) {
        this.cache = cache;
    }

    @Override
    public void handle(HttpExchange exchange) throws IOException {
        try {
            if (!exchange.getRequestMethod().equalsIgnoreCase("POST")) {
                exchange.sendResponseHeaders(405, -1);
                return;
            }
            String body;
            try (InputStream obj = exchange.getRequestBody()){
                body = new String(obj.readAllBytes(), StandardCharsets.UTF_8);
            }
            JobId request = json.fromJson(body, JobId.class);
            if (request == null) {
                RecipesRes res = new RecipesRes("Invalid request payload, jobId is required.", 400, null);
                exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
                exchange.sendResponseHeaders(400, res.getResBytes(json).length);
                try (OutputStream obj = exchange.getResponseBody()) {
                    obj.write(res.getResBytes(json));
                    obj.flush();
                }
                return;
            }
            int jobId = request.getJobId();
            System.out.println(jobId);
            Recipes recipes = cache.getCache(jobId);
            if (recipes == null) {
                RecipesRes res = new RecipesRes("Recipes are not ready yet or wrong jobId. Please try again later.", 202, jobId);
                exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
                exchange.sendResponseHeaders(202, res.getResBytes(json).length);
                try (OutputStream obj = exchange.getResponseBody()) {
                    obj.write(res.getResBytes(json));
                    obj.flush();
                }
                return;
            }
            if (recipes.hasError()) {
                RecipesRes res = new RecipesRes(recipes.getError(), 500, null);
                exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
                exchange.sendResponseHeaders(500, res.getResBytes(json).length);
                try (OutputStream obj = exchange.getResponseBody()) {
                    obj.write(res.getResBytes(json));
                    obj.flush();
                }
                return;
            }
            RecipesRes res = new RecipesRes(recipes.getRecipes());
            exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
            exchange.sendResponseHeaders(200, res.getResBytes(json).length);
            try(OutputStream obj = exchange.getResponseBody()){
                obj.write(res.getResBytes(json));
                obj.flush();
            }
        } catch (Exception e){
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
