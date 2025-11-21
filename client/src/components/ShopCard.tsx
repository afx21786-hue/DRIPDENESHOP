import { Shop } from "@/lib/types";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Star, MapPin, CheckCircle } from "lucide-react";

interface ShopCardProps {
  shop: Shop;
}

export default function ShopCard({ shop }: ShopCardProps) {
  return (
    <Link href={`/shop/${shop.id}`}>
      <motion.div
        whileHover={{ y: -5 }}
        className="group relative w-full cursor-pointer"
      >
        {/* Card Base */}
        <div className="relative overflow-hidden rounded-xl bg-card border border-border shadow-none dark:shadow-lg transition-all duration-300 group-hover:shadow-primary/20 group-hover:border-primary/50">
          
          {/* Banner Image */}
          <div className="h-32 w-full overflow-hidden">
            <div className="absolute inset-0 dark:bg-gradient-to-t dark:from-black/80 dark:to-transparent z-10" />
            <img 
              src={shop.bannerUrl} 
              alt={shop.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* Content */}
          <div className="p-4 pt-10 relative">
            {/* Logo (Floating) */}
            <div className="absolute -top-8 left-4 z-20">
              <div className="h-16 w-16 rounded-full border-2 border-background bg-black overflow-hidden p-0.5">
                <img 
                  src={shop.logoUrl} 
                  alt={shop.name}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              {shop.verified && (
                <div className="absolute bottom-0 right-0 bg-primary text-black rounded-full p-0.5 border-2 border-background" title="Verified Shop">
                  <CheckCircle className="w-3 h-3" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="space-y-1">
              <div className="flex justify-between items-start">
                <h3 className="font-display font-bold text-lg leading-none text-foreground group-hover:text-primary transition-colors">
                  {shop.name}
                </h3>
                <div className="flex items-center gap-1 text-amber-400 text-xs font-bold bg-amber-400/10 px-1.5 py-0.5 rounded-full">
                  <Star className="w-3 h-3 fill-current" />
                  {shop.rating}
                </div>
              </div>
              
              <p className="text-xs text-muted-foreground line-clamp-2 h-8">
                {shop.description}
              </p>
              
              <div className="pt-3 flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span className="truncate max-w-[120px]">{shop.address}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
                  {shop.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
