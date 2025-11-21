import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { CartItem, Product } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/contexts/AuthContext";
import { apiCall } from "@/lib/api";

type CartItemWithProduct = CartItem & { product: Product };

export default function CartSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { currentUser } = useAuth();
  
  const { data: cartItems = [] } = useQuery<CartItemWithProduct[]>({ 
    queryKey: ["/api/cart"],
    queryFn: async () => {
      if (!currentUser) return [];
      return await apiCall("/api/cart");
    },
    enabled: !!currentUser
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiCall(`/api/cart/${id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    }
  });

  const subtotal = cartItems.reduce((acc, item) => acc + (Number(item.product.price) * item.quantity), 0);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary relative">
          <ShoppingBag className="w-5 h-5" />
          {cartItems.length > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full animate-pulse" />
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:w-[400px] border-l-white/10 bg-background/95 backdrop-blur-xl p-0 flex flex-col">
        <SheetHeader className="p-6 border-b border-white/5">
          <SheetTitle className="font-display font-bold text-xl flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" /> Your Drip
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {!currentUser ? (
              <div className="text-center text-muted-foreground py-10 space-y-4">
                <p>Sign in to add items to your cart</p>
                <Link href="/login">
                  <Button onClick={() => setIsOpen(false)}>Sign In</Button>
                </Link>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="text-center text-muted-foreground py-10">
                Your cart is empty.
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-20 bg-white/5 rounded-lg overflow-hidden shrink-0 border border-white/5">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 min-w-0 space-y-1">
                    <h3 className="font-bold text-sm truncate">{item.product.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {item.selectedSize} / {item.selectedColor}
                    </p>
                    <div className="flex justify-between items-center pt-1">
                      <p className="font-mono text-primary text-sm">${Number(item.product.price).toFixed(2)}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">x{item.quantity}</span>
                        <button 
                          className="text-muted-foreground hover:text-destructive transition-colors"
                          onClick={() => deleteMutation.mutate(item.id)}
                          disabled={deleteMutation.isPending}
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>

        <div className="p-6 border-t border-white/10 bg-white/5 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-mono font-bold text-lg">${subtotal.toFixed(2)}</span>
          </div>
          
          <Link href="/cart">
            <Button 
              className="w-full h-12 rounded-full bg-primary text-black hover:bg-primary/90 font-bold text-base"
              onClick={() => setIsOpen(false)}
              disabled={cartItems.length === 0}
            >
              Checkout <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link href="/cart">
            <Button 
              variant="ghost" 
              className="w-full text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              View Full Cart
            </Button>
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
