import { Product } from "@shared/schema";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiCall } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { toast as sonnerToast } from "sonner";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const queryClient = useQueryClient();
  const { currentUser } = useAuth();
  const [, setLocation] = useLocation();

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      if (!currentUser) {
        throw new Error("Please sign in to add items to cart");
      }
      await apiCall("/api/cart", {
        method: "POST",
        body: JSON.stringify({
          productId: product.id,
          quantity: 1,
          selectedSize: product.sizes[0] || "M",
          selectedColor: product.colors[0] || "Black",
        }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      sonnerToast.success(`${product.name} added to cart`);
    },
    onError: (error: Error) => {
      if (error.message.includes("sign in")) {
        sonnerToast.error("Please sign in to add items to cart", {
          action: {
            label: "Sign In",
            onClick: () => setLocation("/login"),
          },
        });
      } else {
        sonnerToast.error("Failed to add to cart");
      }
    },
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

