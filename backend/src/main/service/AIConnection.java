package service;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import com.google.genai.types.GenerateContentConfig;
import io.github.cdimascio.dotenv.Dotenv;
import schemas.Prompt;
import java.io.IOException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import schemas.Recipes;
import com.google.gson.Gson;

public class AIConnection {
    private static final ExecutorService EXECUTOR = Executors.newVirtualThreadPerTaskExecutor();

    private Client client;
    private String apiKey;
    private String gemModel;

    static {
        Runtime.getRuntime().addShutdownHook( new Thread( () -> {
            EXECUTOR.shutdown();
            try {
                if (!EXECUTOR.awaitTermination(10, TimeUnit.SECONDS)) {
                    EXECUTOR.shutdownNow();
                }
            } catch (InterruptedException e) {
                EXECUTOR.shutdownNow();
            };
        }));
    }

    public AIConnection() throws IOException {
        Dotenv dotenv = Dotenv.load();
        this.apiKey = dotenv.get("GEMINI_API_KEY");
        this.gemModel = dotenv.get("GEMINI_MODEL");
        if (apiKey == null || apiKey.isEmpty()) {
            throw new IOException("Key is not Found");
        }
        System.out.println("Initiating AI connection...");
        this.client = Client.builder().apiKey(apiKey).build();
        System.out.println("AI connection established...");
    }

    public CompletableFuture<Recipes> generateRecipes(Prompt prompt, CacheMem cache, int jobId) throws IOException {
        return CompletableFuture.supplyAsync(() -> {
            try {
                GenerateContentConfig config = GenerateContentConfig.builder().responseMimeType("application/json").build();
                GenerateContentResponse response = this.client.models.generateContent(this.gemModel, prompt.getPrompt(), config);
                Recipes recipes = new Gson().fromJson(response.text(), Recipes.class);
                if (recipes == null || recipes.getRecipes() == null) throw new RuntimeException("Parse error");
                cache.setCache(jobId, recipes);
                //System.out.println("Received recipes are: " + recipes.getRecipes().toString());
                return recipes;
            } catch (Exception e) {
                throw new RuntimeException("Error generating recipes: " + e.getMessage(), e);
            }

        }, EXECUTOR);
        
    }
}
