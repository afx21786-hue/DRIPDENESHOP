export type { Shop, Product, CartItem } from "@shared/schema";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "shopowner";
  cart: CartItem[];
  savedShops: string[];
}
