package service;

import java.util.concurrent.ConcurrentHashMap;
import schemas.Recipes;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.Writer;
import java.io.Reader;
import com.google.gson.Gson;
import java.io.FileReader;
import java.lang.reflect.Type;
import com.google.gson.reflect.TypeToken;
import com.google.gson.GsonBuilder;

public class CacheMem {
    private static final String CacheFile = "data" + File.separator + "cache.json";
    private ConcurrentHashMap<Integer, Recipes> cache = new ConcurrentHashMap<>();
    private Gson gson = new GsonBuilder().setPrettyPrinting().create();

    public CacheMem() {
        loadCacheFromFile();
        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            saveCacheToFile();
        }));
    }

    private File getFilePath() {
        String currDir = System.getProperty("user.dir");
        return new File(currDir, CacheFile);
    }

    public void setCache(Integer key, Recipes recipes) {
        this.cache.put(key, recipes);
    }

    public Recipes getCache(Integer key) {
        if (!this.cache.containsKey(key))
            return null;
        return this.cache.get(key);
    }

    private void saveCacheToFile() {
        File file = getFilePath();
        File parent = file.getParentFile();
        if (parent != null && !parent.exists()) {
            if (!parent.mkdirs()) {
                System.err.println("Failed to create cache directory: " + parent.getPath());
                return;
            }
            System.out.println("Cache directory created: " + parent.getPath());
        }
        try (Writer writer = new FileWriter(file)) {
            if (this.cache.isEmpty()) {
                System.out.println("Cache is empty, skipping file write.");
                return;
            }
            gson.toJson(this.cache, writer);
            System.out.println("Cache saved to file: " + file.getPath());
        } catch (IOException e) {
            System.err.println("Error saving cache to file: " + e.getMessage());
        }
    }

    private void loadCacheFromFile() {
        File file = new File(CacheFile);
        if (!file.exists())
            return;
        try (Reader reader = new FileReader(file)) {
            Type cacheType = new TypeToken<ConcurrentHashMap<Integer, Recipes>>() {
            }.getType();
            ConcurrentHashMap<Integer, Recipes> loadedCache = gson.fromJson(reader, cacheType);
            if (loadedCache != null) {
                this.cache = loadedCache;
            }
        } catch (IOException e) {
            System.err.println("Error loading cache from file: " + e.getMessage());
        }
    }

    public void printCache() {
        System.out.println("Current cache contents:");
        for (Integer key : cache.keySet()) {
            System.out.println("Job ID: " + key + ", Recipes: " + cache.get(key).getRecipes());
        }
    }
}
