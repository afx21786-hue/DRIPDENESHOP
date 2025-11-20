import { Shop, Product, User } from "./types";
import techwearBanner from "@assets/generated_images/futuristic_techwear_shop_banner.png";
import techwearLogo from "@assets/generated_images/techwear_shop_logo.png";
import y2kBanner from "@assets/generated_images/y2k_pop_shop_banner.png";
import y2kLogo from "@assets/generated_images/y2k_pop_shop_logo.png";
import gothBanner from "@assets/generated_images/goth_ninja_shop_banner.png";
import gothLogo from "@assets/generated_images/goth_ninja_shop_logo.png";
import digitalBanner from "@assets/generated_images/digital_art_shop_banner.png";
import digitalLogo from "@assets/generated_images/digital_art_shop_logo.png";
import voidBanner from "@assets/generated_images/void_apparel_banner.png";
import voidLogo from "@assets/generated_images/void_apparel_logo.png";
import glitchLogo from "@assets/generated_images/glitch_vintage_logo.png";
import cyberSkateBanner from "@assets/generated_images/cyber_skate_banner.png";
import cyberSkateLogo from "@assets/generated_images/cyber_skate_logo.png";
import neonKicksBanner from "@assets/generated_images/neon_kicks_banner.png";

export const MOCK_SHOPS: Shop[] = [
  {
    id: "shop-1",
    name: "Neon Kicks",
    description: "Exclusive drops and futuristic footwear for the modern stepper.",
    address: "123 Cyber Lane, Neo-Tokyo",
    ownerId: "owner-1",
    logoUrl: "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=200&h=200",
    bannerUrl: neonKicksBanner,
    rating: 4.8,
    category: "Footwear",
    verified: true,
  },
  {
    id: "shop-2",
    name: "Void Apparel",
    description: "Minimalist streetwear designed for the void. Monochrome aesthetics.",
    address: "404 Null Ave, Digital City",
    ownerId: "owner-2",
    logoUrl: voidLogo,
    bannerUrl: voidBanner,
    rating: 4.5,
    category: "Clothing",
    verified: false,
  },
  {
    id: "shop-3",
    name: "Glitch Vintage",
    description: "Curated vintage finds from the 90s and Y2K era. Rare heat only.",
    address: "88 Retro Blvd, Vaporwave District",
    ownerId: "owner-3",
    logoUrl: glitchLogo,
    bannerUrl: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1200&h=400",
    rating: 4.9,
    category: "Vintage",
    verified: false,
  },
  {
    id: "shop-4",
    name: "Cyber Skate",
    description: "Decks, wheels, and hardware for the concrete jungle.",
    address: "720 Grind St, Skate Park",
    ownerId: "owner-4",
    logoUrl: cyberSkateLogo,
    bannerUrl: cyberSkateBanner,
    rating: 4.7,
    category: "Skate",
    verified: false,
  },
  {
    id: "shop-5",
    name: "Protocol_7",
    description: "High-performance technical apparel for urban exploration.",
    address: "Sector 7, Industrial Zone",
    ownerId: "owner-5",
    logoUrl: techwearLogo,
    bannerUrl: techwearBanner,
    rating: 4.9,
    category: "Techwear",
    verified: true,
  },
  {
    id: "shop-6",
    name: "Y2K CANDY",
    description: "Nostalgic pop culture fashion and glossy accessories.",
    address: "1999 Mall, Food Court",
    ownerId: "owner-6",
    logoUrl: y2kLogo,
    bannerUrl: y2kBanner,
    rating: 4.6,
    category: "Pop",
    verified: true,
  },
  {
    id: "shop-7",
    name: "SHADOW OPS",
    description: "Avant-garde darkwear and artisanal pieces.",
    address: "Underground Level 3",
    ownerId: "owner-7",
    logoUrl: gothLogo,
    bannerUrl: gothBanner,
    rating: 4.8,
    category: "Darkwear",
    verified: true,
  },
  {
    id: "shop-8",
    name: "RGB Gallery",
    description: "Wearable digital art and projection-ready fabrics.",
    address: "The Metaverse, Server 1",
    ownerId: "owner-8",
    logoUrl: digitalLogo,
    bannerUrl: digitalBanner,
    rating: 5.0,
    category: "Digital",
    verified: true,
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    shopId: "shop-1",
    name: "Cyber Runner 2077",
    price: 250,
    images: ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=800&q=80"],
    sizes: ["US 8", "US 9", "US 10", "US 11"],
    colors: ["Neon Green", "Black"],
    category: "Sneakers",
    description: "High-performance sneakers with adaptive lacing and neon accents.",
  },
  {
    id: "prod-2",
    shopId: "shop-1",
    name: "Holo-dunk Low",
    price: 180,
    images: ["https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80"],
    sizes: ["US 7", "US 8", "US 9"],
    colors: ["White/Holo"],
    category: "Sneakers",
    description: "Classic silhouette updated with holographic panels.",
  },
  {
    id: "prod-3",
    shopId: "shop-2",
    name: "Void Oversized Hoodie",
    price: 85,
    images: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80"],
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Charcoal"],
    category: "Hoodies",
    description: "Heavyweight cotton hoodie with dropped shoulders and minimal branding.",
  },
  {
    id: "prod-4",
    shopId: "shop-3",
    name: "90s Windbreaker",
    price: 120,
    images: ["https://images.unsplash.com/photo-1606105961732-6b32678a6339?auto=format&fit=crop&w=800&q=80"],
    sizes: ["L"],
    colors: ["Teal/Purple"],
    category: "Jackets",
    description: "Authentic vintage windbreaker. Excellent condition.",
  },
  {
    id: "prod-5",
    shopId: "shop-5",
    name: "Tactical Vest V3",
    price: 150,
    images: ["https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=800&q=80"],
    sizes: ["M", "L"],
    colors: ["Black", "Olive"],
    category: "Techwear",
    description: "Utility vest with 12 pockets and water-resistant coating.",
  },
    {
    id: "prod-6",
    shopId: "shop-6",
    name: "Cyber Heart Choker",
    price: 45,
    images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80"],
    sizes: ["One Size"],
    colors: ["Pink", "Silver"],
    category: "Accessories",
    description: "Chrome-plated heart choker with LED accent.",
  },
];

export const MOCK_USER: User = {
  id: "user-1",
  name: "Drip Seeker",
  email: "drip@example.com",
  role: "user",
  cart: [],
  savedShops: ["shop-1"],
};
