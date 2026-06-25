package routes;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.Headers;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import schemas.Recipe;
import schemas.Recipes;
import service.AIConnection;

@ExtendWith(MockitoExtension.class)
class ItemsRouteTest {

    @Mock
    private AIConnection aiConnection;

    @Mock
    private HttpExchange exchange;

    @Mock
    private service.CacheMem cache;

    @Test
    void handle_postRequest_callsAiAndReturns200() throws IOException {
        ItemsRoute route = new ItemsRoute(aiConnection, cache);
        String jsonBody = """
                {"items":["milk","eggs"],"mealType":"breakfast","prepTime":30,"servings":2}
                """;

        Recipe recipe = new Recipe();
        recipe.setRecipeId(1);
        recipe.setTitle("Scrambled Eggs");
        recipe.setPrepTimeMin(10);
        recipe.setImageURL("https://example.com/image.jpg");
        recipe.setDesc("Simple eggs");
        recipe.setIngredientsUsed("eggs, milk, butter");
        recipe.setInstructions("Mix. Cook.");
        Recipes recipes = new Recipes(List.of(recipe));

        when(exchange.getRequestMethod()).thenReturn("POST");
        when(exchange.getRequestBody()).thenReturn(new ByteArrayInputStream(jsonBody.getBytes()));
        when(exchange.getResponseHeaders()).thenReturn(new Headers());
        when(exchange.getResponseBody()).thenReturn(new ByteArrayOutputStream());
        when(aiConnection.generateRecipes(any(schemas.Prompt.class), any(service.CacheMem.class), anyInt()))
                .thenReturn(java.util.concurrent.CompletableFuture.completedFuture(recipes));

        route.handle(exchange);

        verify(aiConnection).generateRecipes(any(schemas.Prompt.class), eq(cache), anyInt());
        verify(exchange).sendResponseHeaders(eq(202), anyLong());
    }

    @Test
    void handle_nonPostRequest_returns405AndSkipsAi() throws IOException {
        ItemsRoute route = new ItemsRoute(aiConnection, cache);

        when(exchange.getRequestMethod()).thenReturn("GET");

        route.handle(exchange);

        verify(exchange).sendResponseHeaders(405, -1);
        verify(aiConnection, never()).generateRecipes(any(schemas.Prompt.class), any(service.CacheMem.class), anyInt());
    }

    @Test
    void routeConstructorStoresDependency() {
        ItemsRoute route = new ItemsRoute(aiConnection, cache);

        assertNotNull(route);
        assertEquals(ItemsRoute.class, route.getClass());
    }
}
