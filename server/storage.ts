import { type Shop, type InsertShop, type Product, type InsertProduct, type CartItem, type InsertCartItem, type DbCartItem, shops, products, cartItems } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getShops(): Promise<Shop[]>;
  getShop(id: number): Promise<Shop | undefined>;
  getProducts(shopId?: number): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  // Cart methods
  getCartItems(userId: string): Promise<CartItem[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  removeFromCart(id: number): Promise<void>;
  clearCart(userId: string): Promise<void>;
  // Seed
  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getShops(): Promise<Shop[]> {
    return await db.select().from(shops);
  }

  async getShop(id: number): Promise<Shop | undefined> {
    const [shop] = await db.select().from(shops).where(eq(shops.id, id));
    return shop;
  }

  async getProducts(shopId?: number): Promise<Product[]> {
    if (shopId) {
      return await db.select().from(products).where(eq(products.shopId, shopId));
    }
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getCartItems(userId: string): Promise<CartItem[]> {
    const items = await db.select().from(cartItems).where(eq(cartItems.userId, userId));
    const result: CartItem[] = [];
    
    for (const item of items) {
      const product = await this.getProduct(item.productId);
      if (product) {
        // Merge product with cart item metadata, including cart item ID and product ID
        result.push({
          ...product,
          cartItemId: item.id,
          productId: item.productId,
          quantity: item.quantity,
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor,
        });
      }
    }
    return result;
  }

  async addToCart(item: InsertCartItem): Promise<CartItem> {
    const [newItem] = await db.insert(cartItems).values(item).returning();
    const product = await this.getProduct(newItem.productId);
    if (!product) {
      throw new Error("Product not found");
    }
    return {
      ...product,
      cartItemId: newItem.id,
      productId: newItem.productId,
      quantity: newItem.quantity,
      selectedSize: newItem.selectedSize,
      selectedColor: newItem.selectedColor,
    };
  }

  async removeFromCart(id: number): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async clearCart(userId: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.userId, userId));
  }

  async seedData(): Promise<void> {
    const existingShops = await this.getShops();
    if (existingShops.length > 0) return;

    // Seed Shops
    // Note: We map the string IDs from mock to auto-increment IDs in DB
    // But for simplicity here I'll just insert them and let DB assign IDs
    // Ideally we should preserve the mapping if frontend relies on specific IDs
    // But since we are migrating, we will update frontend to fetch from DB
    
    // No demo shops - users will create their own shops
    const shopsData: InsertShop[] = [];

    // We insert shops first to get their IDs
    const createdShops = await db.insert(shops).values(shopsData).returning();

    // Seed Products
    // We'll assign products to the first few shops
    if (createdShops.length > 0) {
       const productsData: InsertProduct[] = [
         {
           shopId: createdShops[0].id,
           name: "Cyber Runner 2077",
           price: "250",
           images: ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=800&q=80"],
           sizes: ["US 8", "US 9", "US 10", "US 11"],
           colors: ["Neon Green", "Black"],
           category: "Sneakers",
           description: "High-performance sneakers with adaptive lacing and neon accents.",
         },
          {
           shopId: createdShops[0].id,
           name: "Holo-dunk Low",
           price: "180",
           images: ["https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80"],
           sizes: ["US 7", "US 8", "US 9"],
           colors: ["White/Holo"],
           category: "Sneakers",
           description: "Classic silhouette updated with holographic panels.",
         },
         {
            shopId: createdShops[1].id,
            name: "Void Oversized Hoodie",
            price: "85",
            images: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80"],
            sizes: ["M", "L", "XL"],
            colors: ["Black", "Charcoal"],
            category: "Hoodies",
            description: "Heavyweight cotton hoodie with dropped shoulders and minimal branding.",
         }
       ];
       
       await db.insert(products).values(productsData);
    }
  }
}

export const storage = new DatabaseStorage();

