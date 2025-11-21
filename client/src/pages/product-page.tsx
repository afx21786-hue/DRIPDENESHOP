import { useParams, useLocation } from "wouter";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Minus, Plus, Heart, Share } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import NotFound from "@/pages/not-found";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Product, Shop } from "@shared/schema";
import { apiCall } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { toast as sonnerToast } from "sonner";

export default function ProductPage() {
  const { id } = useParams();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const { currentUser } = useAuth();
  const [, setLocation] = useLocation();

  const { data: product, isLoading: productLoading } = useQuery<Product>({
    queryKey: [`/api/products/${id}`],
    enabled: !!id
  });

  const { data: shop } = useQuery<Shop>({
    queryKey: [`/api/shops/${product?.shopId}`],
    enabled: !!product?.shopId
  });

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      if (!product) return;
      if (!currentUser) {
        throw new Error("Please sign in to add items to cart");
      }
      await apiCall("/api/cart", {
        method: "POST",
        body: JSON.stringify({
          productId: product.id,
          quantity: quantity,
          selectedSize: selectedSize,
          selectedColor: selectedColor,
        }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      sonnerToast.success(`${product?.name} (x${quantity}) added to cart`);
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
  
  if (productLoading) return <div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>;
  if (!product) return <NotFound />;


  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast({
        title: "Select options",
        description: "Please select a size and color.",
        variant: "destructive"
      });
      return;
    }

    addToCartMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-20">
        <Link href={`/shop/${shop?.id}`}>
          <Button variant="ghost" className="mb-6 pl-0 hover:pl-2 transition-all text-muted-foreground">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to {shop?.name || "Shop"}
          </Button>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-card border border-white/5 relative">
              <img 
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {/* Placeholders for extra images */}
              {[...Array(3)].map((_, i) => (
                <div key={i} className="aspect-square rounded-lg bg-card border border-white/5 overflow-hidden opacity-50 hover:opacity-100 cursor-pointer transition-opacity">
                  <img 
                    src={product.images[0]} 
                    alt="Thumbnail" 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl md:text-5xl font-display font-bold mb-2">{product.name}</h1>
              <p className="text-2xl font-mono text-primary">${Number(product.price).toFixed(2)}</p>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {product.description}
              <br /><br />
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>

            {/* Selectors */}
            <div className="space-y-6">
              {/* Color */}
              <div className="space-y-3">
                <span className="text-sm font-medium text-muted-foreground">Select Color</span>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-full border text-sm transition-all ${
                        selectedColor === color 
                          ? "border-primary bg-primary/10 text-primary" 
                          : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="space-y-3">
                <span className="text-sm font-medium text-muted-foreground">Select Size</span>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 rounded-lg border flex items-center justify-center text-sm transition-all ${
                        selectedSize === size 
                          ? "border-primary bg-primary/10 text-primary" 
                          : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="space-y-3">
                <span className="text-sm font-medium text-muted-foreground">Quantity</span>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-white/10 rounded-full bg-white/5">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center hover:text-primary transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-mono">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center hover:text-primary transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4 border-t border-white/10">
              <Button 
                size="lg" 
                className="flex-1 rounded-full bg-primary text-black hover:bg-primary/90 h-14 text-base font-bold"
                onClick={handleAddToCart}
                disabled={addToCartMutation.isPending}
              >
                Add to Cart - ${(Number(product.price) * quantity).toFixed(2)}
              </Button>
              <Button size="icon" variant="outline" className="h-14 w-14 rounded-full border-white/10">
                <Heart className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="outline" className="h-14 w-14 rounded-full border-white/10">
                <Share className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

