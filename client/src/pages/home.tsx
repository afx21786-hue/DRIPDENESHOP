import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MOCK_SHOPS } from "@/lib/mockData";
import Navbar from "@/components/layout/Navbar";
import ShopCard from "@/components/ShopCard";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/futuristic_neon_streetwear_digital_lounge_background.png";
import { Search, Filter, SlidersHorizontal, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(MOCK_SHOPS.map(s => s.category)));

  const filteredShops = MOCK_SHOPS.filter(shop => {
    const matchesSearch = shop.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          shop.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? shop.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const scrollToShops = () => {
    document.getElementById('shop-directory')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen max-h-[900px] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-background" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        </div>

        {/* Content */}
        <div className="container relative z-10 px-4 pt-20 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-mono text-primary mb-4">
              BETA ACCESS LIVE
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black tracking-tighter leading-[0.9] mb-2">
              YOUR DRIP.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary animate-gradient-x">
                YOUR DEN.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto font-light">
              Discover local heat. Shop exclusive drops from underground boutiques directly from the source.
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
              className="h-12 px-8 text-base rounded-full bg-white text-black hover:bg-primary hover:text-black transition-all duration-300 border-none"
            >
              Explore Shops
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-base rounded-full border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 backdrop-blur-sm">
              Open Your Shop
            </Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          onClick={scrollToShops}
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
        </motion.div>
      </section>

      {/* Marquee / Vibe Check */}
      <section className="py-10 border-y border-white/5 bg-white/[0.02] overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-4xl md:text-6xl font-display font-black text-white/5 mx-8 uppercase tracking-tight select-none">
              Drip Or Drown • Local Heat • Global Reach • 
            </span>
          ))}
        </div>
      </section>

      {/* Shop Directory Section */}
      <section id="shop-directory" className="py-20 container mx-auto px-4">
        <div className="flex flex-col gap-8 mb-12">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-4">
              The Directory
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Explore the curated list of independent streetwear boutiques, vintage archives, and digital concept stores.
            </p>
          </div>

          {/* Controls */}
          <div className="sticky top-20 z-30 bg-background/80 backdrop-blur-xl border-y border-white/5 py-4 -mx-4 px-4 md:mx-0 md:px-0 md:rounded-xl md:border">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
              
              {/* Search */}
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search shops..." 
                  className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-colors"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Filter Dropdown */}
              <div className="flex items-center gap-2 w-full md:w-auto">
                 {selectedCategory && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="bg-primary/10 text-primary gap-2"
                      onClick={() => setSelectedCategory(null)}
                    >
                      {selectedCategory} <span className="text-xs opacity-50">✕</span>
                    </Button>
                  )}
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="border-white/10 gap-2 ml-auto md:ml-0">
                      <SlidersHorizontal className="w-4 h-4" />
                      Filters
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 bg-card border-white/10 backdrop-blur-xl">
                    <DropdownMenuLabel>Categories</DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-white/10" />
                    <DropdownMenuCheckboxItem 
                      checked={selectedCategory === null}
                      onCheckedChange={() => setSelectedCategory(null)}
                    >
                      All Shops
                    </DropdownMenuCheckboxItem>
                    {categories.map(cat => (
                      <DropdownMenuCheckboxItem
                        key={cat}
                        checked={selectedCategory === cat}
                        onCheckedChange={() => setSelectedCategory(cat)}
                      >
                        {cat}
                      </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </div>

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
                onClick={() => {setSearchTerm(""); setSelectedCategory(null)}}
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
