import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MOCK_PRODUCTS } from "@/lib/mockData";
import { ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function CartSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  
  // Mock cart items derived from mock products (same as Cart page for consistency)
  const cartItems = [
    { ...MOCK_PRODUCTS[0], quantity: 1, size: "US 10", color: "Neon Green" },
    { ...MOCK_PRODUCTS[2], quantity: 2, size: "L", color: "Black" },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary relative">
          <ShoppingBag className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full animate-pulse" />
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
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="w-20 h-20 bg-white/5 rounded-lg overflow-hidden shrink-0 border border-white/5">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 min-w-0 space-y-1">
                  <h3 className="font-bold text-sm truncate">{item.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {item.size} / {item.color}
                  </p>
                  <div className="flex justify-between items-center pt-1">
                    <p className="font-mono text-primary text-sm">${item.price.toFixed(2)}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">x{item.quantity}</span>
                      <button className="text-muted-foreground hover:text-destructive transition-colors">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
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
