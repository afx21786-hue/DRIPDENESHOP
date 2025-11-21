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

    // No demo shops - users will create their own shops
    // Seeding is disabled to allow users to start with an empty store
  }
}

export const storage = new DatabaseStorage();

