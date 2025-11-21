import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCartItemSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Seed data on startup
  await storage.seedData();

  app.get("/api/shops", async (req, res) => {
    const shops = await storage.getShops();
    res.json(shops);
  });

  app.get("/api/shops/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });
    
    const shop = await storage.getShop(id);
    if (!shop) return res.status(404).json({ message: "Shop not found" });
    
    res.json(shop);
  });

  app.get("/api/products", async (req, res) => {
    const shopId = req.query.shopId ? parseInt(req.query.shopId as string) : undefined;
    const products = await storage.getProducts(shopId);
    res.json(products);
  });

  app.get("/api/products/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });

    const product = await storage.getProduct(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json(product);
  });

  app.get("/api/cart/:userId", async (req, res) => {
    const cartItems = await storage.getCartItems(req.params.userId);
    res.json(cartItems);
  });

  app.post("/api/cart", async (req, res) => {
    const result = insertCartItemSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ message: "Invalid cart item", errors: result.error });
    }

    const newItem = await storage.addToCart(result.data);
    res.json(newItem);
  });

  app.delete("/api/cart/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });
    
    await storage.removeFromCart(id);
    res.status(204).end();
  });

  app.delete("/api/cart/user/:userId", async (req, res) => {
    await storage.clearCart(req.params.userId);
    res.status(204).end();
  });

  const httpServer = createServer(app);
  return httpServer;
}

