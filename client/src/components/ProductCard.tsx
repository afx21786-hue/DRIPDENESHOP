import { Product } from "@shared/schema";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/cart", {
        userId: "user-1", // Hardcoded for now
        productId: product.id,
        quantity: 1,
        selectedSize: product.sizes[0] || "M", // Default to first size
        selectedColor: product.colors[0] || "Black", // Default to first color
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart/user-1"] });
      toast({
        title: "Added to Cart",
        description: `${product.name} has been added to your cart.`,
      });
    },
    onError: () => {
       toast({
        title: "Error",
        description: "Failed to add to cart.",
        variant: "destructive",
      });
    }
  });

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCartMutation.mutate();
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
            disabled={addToCartMutation.isPending}
            className="absolute bottom-3 right-3 h-8 w-8 rounded-full bg-white text-black flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary hover:text-white shadow-lg disabled:opacity-50"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Info */}
        <div className="p-3 space-y-1">
          <h3 className="font-medium text-sm text-foreground truncate">{product.name}</h3>
          <div className="flex justify-between items-center">
            <p className="text-muted-foreground text-xs">{product.category}</p>
            <span className="font-mono font-bold text-sm text-primary">${Number(product.price).toFixed(2)}</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

