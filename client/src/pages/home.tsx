import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import ShopCard from "@/components/ShopCard";
import { motion } from "framer-motion";
import heroBgDark from "@assets/generated_images/neon_underground_streetwear_shop_dark.png";
import heroBgLight from "@assets/generated_images/white_streetwear_and_sneakers_shop_interior_from_corner_view.png";
import { useShop } from "@/lib/shop-context";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Shop } from "@shared/schema";

export default function Home() {
  const { searchTerm, setSearchTerm, selectedCategory, setSelectedCategory, selectedLocation, setSelectedLocation } = useShop();
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [_, setLocation] = useLocation();

  const { data: shops = [], isLoading } = useQuery<Shop[]>({ 
    queryKey: ["/api/shops"]
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredShops = shops.filter(shop => {
    const matchesSearch = shop.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          shop.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? shop.category === selectedCategory : true;
    const matchesLocation = selectedLocation ? shop.address.includes(selectedLocation) : true;
    
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const scrollToShops = () => {
    document.getElementById('shop-directory')?.scrollIntoView({ behavior: 'smooth' });
  };

  const isDark = !mounted || theme === 'dark';

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen max-h-[900px] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBgLight} 
            alt="Hero Background" 
            className="w-full h-full object-cover transition-opacity duration-500"
          />
          <div className={`absolute inset-0 bg-gradient-to-b ${isDark ? 'from-black/10 via-black/30' : 'from-transparent via-transparent'} to-background`} />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        </div>

        {/* Content */}
        <div className="container relative z-10 px-4 pt-20 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black tracking-tighter leading-[0.9] mb-2">
              YOUR DRIP.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary animate-gradient-x">
                YOUR DEN.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto font-light">
              BE THE DRIP
            </p>
          </motion.div>

          <motion.div 
            className="flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <Button 
              size="lg" 
              onClick={scrollToShops}
              variant="outline"
              className="h-12 px-8 text-base rounded-full border-border/20 bg-background/5 hover:bg-background/10 hover:border-border/40 backdrop-blur-sm"
            >
              Explore Shops
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => setLocation('/auth')}
              className="h-12 px-8 text-base rounded-full border-border/20 bg-background/5 hover:bg-background/10 hover:border-border/40 backdrop-blur-sm"
            >
              Open Your Shop
            </Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/50 flex flex-col items-center gap-2 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          onClick={scrollToShops}
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-muted-foreground/50 to-transparent" />
        </motion.div>
      </section>

      {/* Marquee / Vibe Check */}
      <section className="py-10 border-y border-border/5 bg-muted/5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-4xl md:text-6xl font-display font-black text-muted-foreground/10 mx-8 uppercase tracking-tight select-none">
              Drip Or Drown • Local Heat • Global Reach • 
            </span>
          ))}
        </div>
      </section>


      {/* Shop Directory Section */}
      <section id="shop-directory" className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredShops.length > 0 ? (
            filteredShops.map((shop, idx) => (
              <motion.div
                key={shop.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <ShopCard shop={shop} />
              </motion.div>
            ))
          ) : (
             <div className="col-span-full text-center py-20 text-muted-foreground">
              <p className="text-lg">No shops found matching your vibe.</p>
              <Button 
                variant="link" 
                onClick={() => {
                  setSearchTerm(""); 
                  setSelectedCategory(null);
                  setSelectedLocation(null);
                }}
                className="text-primary"
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
