
import java.io.IOException;
import java.io.Writer;

import server.Server;
import routes.ItemsRoute;
import service.AIConnection;
import service.CacheMem;
import routes.GetItems;
import java.io.File;

public class Main {
    private static CacheMem cache = new CacheMem();

    public static void main(String[] args) throws IOException {
        //String file = System.getProperty("user.id") + File.separator + "data" + File.separator + "cache.json";
        // File file = new File(System.getProperty("user.dir"), "data" + File.separator + "cache.json");
        // File parent = file.getParentFile();
        // if (parent != null && !parent.exists()) {
        //     if (!parent.mkdirs()) {
        //         System.err.println("Failed to create cache directory: " + parent.getPath());
        //         return;
        //     }
        // }
        // System.out.println("Cache file path: " + file.getPath());
        // System.out.println("Parent: " + parent.getPath());
        //String currDir = System.getProperty("user.dir");
        //System.out.println("Current directory: " + currDir);
        //cache.printCache();
        Server server = Server.createServer(3000);
        AIConnection aiConnection = new AIConnection();
        server.getServer().createContext("/insertItems", new ItemsRoute(aiConnection, cache));
        server.getServer().createContext("/getItems", new GetItems(cache));
        server.start();
    }
}