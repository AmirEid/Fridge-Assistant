package server;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;

public class Server {
    private HttpServer server;

    private Server(int port) throws IOException {
        server = HttpServer.create(
                new InetSocketAddress(port),
                10);
    }

    public static Server createServer(int port) {
        try {
            return new Server(port);
        } catch (IOException error) {
            throw new RuntimeException("Failed to start server on port: " + port, error);
        }
    }

    public void start() {
        server.start();
        System.out.println("Server running ...");
    }

    public HttpServer getServer() {
        return server;
    }
}
