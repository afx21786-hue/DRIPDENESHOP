import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import ShopCard from "@/components/ShopCard";
import { Button } from "@/components/ui/button";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Shop } from "@shared/schema";

export default function ShopDirectory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: shops = [] } = useQuery<Shop[]>({ 
    queryKey: ["/api/shops"]
  });

  const categories = Array.from(new Set(shops.map(s => s.category)));

  const filteredShops = shops.filter(shop => {
    const matchesSearch = shop.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          shop.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? shop.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-20">
        {/* Header */}
        <div className="mb-12 space-y-4">
          <h1 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter">
            The Den
          </h1>
          <p className="text-muted-foreground max-w-xl">
            Explore the curated directory of independent streetwear boutiques, vintage archives, and digital concept stores.
          </p>
        </div>

        {/* Controls */}
        <div className="sticky top-20 z-30 bg-background/80 backdrop-blur-xl border-y border-white/5 py-4 mb-10 -mx-4 px-4 md:mx-0 md:px-0 md:rounded-xl md:border">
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

            {/* Filters */}
            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              <Button 
                variant="ghost" 
                size="sm" 
                className={!selectedCategory ? "bg-primary/10 text-primary" : "text-muted-foreground"}
                onClick={() => setSelectedCategory(null)}
              >
                All
              </Button>
              {categories.map(cat => (
                <Button
                  key={cat}
                  variant="ghost"
                  size="sm"
                  className={selectedCategory === cat ? "bg-primary/10 text-primary" : "text-muted-foreground"}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Button>
              ))}
              <div className="w-px h-6 bg-white/10 mx-2" />
              <Button variant="outline" size="sm" className="border-white/10 gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Grid */}
        {filteredShops.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredShops.map((shop, idx) => (
              <motion.div
                key={shop.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <ShopCard shop={shop} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-muted-foreground">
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
      </main>
    </div>
  );
}
