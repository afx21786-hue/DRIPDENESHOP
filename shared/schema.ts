import { pgTable, text, serial, integer, boolean, decimal, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: text("id").primaryKey(), // Firebase UID
  email: text("email").notNull().unique(),
  username: text("username").notNull().unique(),
});

export const shops = pgTable("shops", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  address: text("address").notNull(),
  ownerId: text("owner_id").notNull(), // For now using text to match mock
  logoUrl: text("logo_url").notNull(),
  bannerUrl: text("banner_url").notNull(),
  rating: decimal("rating").notNull(),
  category: text("category").notNull(),
  verified: boolean("verified").default(false),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  shopId: integer("shop_id").notNull().references(() => shops.id),
  name: text("name").notNull(),
  price: decimal("price").notNull(),
  images: text("images").array().notNull(),
  sizes: text("sizes").array().notNull(),
  colors: text("colors").array().notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
});

export const cartItems = pgTable("cart_items", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(), // Temporary user ID
  productId: integer("product_id").notNull().references(() => products.id),
  quantity: integer("quantity").notNull(),
  selectedSize: text("selected_size").notNull(),
  selectedColor: text("selected_color").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertShopSchema = createInsertSchema(shops);
export const insertProductSchema = createInsertSchema(products);
export const insertCartItemSchema = createInsertSchema(cartItems);

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Shop = typeof shops.$inferSelect;
export type InsertShop = z.infer<typeof insertShopSchema>;
export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type DbCartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = z.infer<typeof insertCartItemSchema>;

// Frontend CartItem type that includes product details plus cart metadata
export type CartItem = Product & {
  cartItemId: number;  // ID from cart_items table
  productId: number;   // Original product ID from cart_items table
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};
