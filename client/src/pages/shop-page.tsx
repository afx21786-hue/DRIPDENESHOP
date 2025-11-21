import { useParams, Link } from "wouter";
import Navbar from "@/components/layout/Navbar";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { MapPin, Star, Share2, Heart, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import NotFound from "@/pages/not-found";
import { useQuery } from "@tanstack/react-query";
import { Shop, Product } from "@shared/schema";

export default function ShopPage() {
  const { id } = useParams();
  const idNum = parseInt(id || "0");

  const { data: shop, isLoading: shopLoading } = useQuery<Shop>({
    queryKey: [`/api/shops/${idNum}`],
    enabled: !!idNum
  });

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: [`/api/products?shopId=${idNum}`],
    enabled: !!idNum
  });

  if (shopLoading) return <div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>;
  if (!shop) return <NotFound />;

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      {/* Shop Header */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10" />
        <img 
          src={shop.bannerUrl} 
          alt={shop.name} 
          className="w-full h-full object-cover"
        />
      </div>

      <main className="container mx-auto px-4 relative z-20 -mt-20 pb-20">
        {/* Shop Info Card */}
        <div className="bg-card/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-end gap-6 mb-12 shadow-2xl">
          {/* Logo */}
          <div className="relative -mt-16 md:-mt-20 shrink-0">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full p-1 bg-background border border-white/10">
              <img 
                src={shop.logoUrl} 
                alt={shop.name} 
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            {shop.verified && (
              <div className="absolute bottom-0 right-0 bg-primary text-black text-xs font-bold px-2 py-0.5 rounded-full border-2 border-background flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                VERIFIED
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-display font-bold flex items-center gap-2">
                  {shop.name}
                </h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {shop.address}
                  </span>
                  <span className="flex items-center gap-1 text-amber-400">
                    <Star className="w-4 h-4 fill-current" /> {Number(shop.rating)}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="rounded-full border-white/10">
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-white/10">
                  <Heart className="w-4 h-4" />
                </Button>
                <Button className="rounded-full bg-primary text-black hover:bg-primary/90 px-6">
                  Follow
                </Button>
              </div>
            </div>
            <p className="text-muted-foreground max-w-2xl">{shop.description}</p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-bold">Latest Drops</h2>
            <span className="text-muted-foreground text-sm">{products.length} Items</span>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="h-40 flex items-center justify-center border border-dashed border-white/10 rounded-xl text-muted-foreground">
              No products available yet.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

