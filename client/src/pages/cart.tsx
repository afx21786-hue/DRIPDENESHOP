import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { MOCK_PRODUCTS } from "@/lib/mockData";
import { Trash2, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Cart() {
  // Mock cart items derived from mock products
  const cartItems = [
    { ...MOCK_PRODUCTS[0], quantity: 1, size: "US 10", color: "Neon Green" },
    { ...MOCK_PRODUCTS[2], quantity: 2, size: "L", color: "Black" },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = 15.00;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-20">
        <h1 className="text-4xl font-display font-bold mb-8">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 bg-card border border-white/5 rounded-xl items-start">
                <div className="w-24 h-24 bg-white/5 rounded-lg overflow-hidden shrink-0">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold truncate">{item.name}</h3>
                    <p className="font-mono text-primary">${item.price.toFixed(2)}</p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {item.size} / {item.color}
                  </p>
                  
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-muted-foreground">Qty:</span>
                      <span className="font-mono bg-white/5 px-2 py-1 rounded">{item.quantity}</span>
                    </div>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card/50 backdrop-blur-md border border-white/10 rounded-xl p-6 space-y-6 sticky top-24">
              <h3 className="font-display font-bold text-xl">Order Summary</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="h-px bg-white/10 my-2" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <Button className="w-full h-12 rounded-full bg-primary text-black hover:bg-primary/90 font-bold text-base">
                Checkout <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              
              <p className="text-xs text-center text-muted-foreground">
                Secure checkout powered by DripDen Pay.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
