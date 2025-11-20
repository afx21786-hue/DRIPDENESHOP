export interface Shop {
  id: string;
  name: string;
  description: string;
  address: string;
  ownerId: string;
  logoUrl: string;
  bannerUrl: string;
  rating: number;
  category: string;
  verified?: boolean;
}

export interface Product {
  id: string;
  shopId: string;
  name: string;
  price: number;
  images: string[];
  sizes: string[];
  colors: string[];
  category: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "shopowner";
  cart: CartItem[];
  savedShops: string[];
}
