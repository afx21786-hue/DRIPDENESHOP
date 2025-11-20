import { Product } from "@/lib/types";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Link href={`/product/${product.id}`}>
      <motion.div 
        className="group relative bg-card rounded-xl overflow-hidden border border-white/5 hover:border-white/20 transition-colors"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {/* Image */}
        <div className="aspect-square overflow-hidden relative bg-secondary/5">
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Quick Add Button */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-3 right-3 h-8 w-8 rounded-full bg-white text-black flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary hover:text-white shadow-lg"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Info */}
        <div className="p-3 space-y-1">
          <h3 className="font-medium text-sm text-foreground truncate">{product.name}</h3>
          <div className="flex justify-between items-center">
            <p className="text-muted-foreground text-xs">{product.category}</p>
            <span className="font-mono font-bold text-sm text-primary">${product.price}</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
