import { Link, useLocation } from "wouter";
import { Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import logo from "@assets/generated_images/dripden_app_logo_icon.png";
import CartSidebar from "@/components/CartSidebar";

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 group shrink-0">
            <div className="relative w-8 h-8 overflow-hidden rounded-lg">
              <img 
                src={logo} 
                alt="DripDen Logo" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <span className="font-display font-bold text-xl tracking-tighter bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent hidden sm:block">
              DripDen
            </span>
          </a>
        </Link>

        {/* Search Bar (Center) */}
        <div className="flex-1 max-w-md relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            type="text" 
            placeholder="Search for shops, brands, or heat..." 
            className="w-full bg-white/5 border-white/10 pl-10 rounded-full focus-visible:ring-primary/50 transition-all hover:bg-white/10"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* Mobile Search Trigger */}
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary sm:hidden">
            <Search className="w-5 h-5" />
          </Button>
          
          <CartSidebar />

          <Link href="/auth">
            <Button variant="outline" size="sm" className="hidden sm:flex border-white/10 hover:bg-white/5 hover:text-primary">
              Sign In
            </Button>
          </Link>

          {/* Mobile Menu */}
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-muted-foreground">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="border-l-white/10 bg-background/95 backdrop-blur-xl">
              <div className="flex flex-col gap-6 mt-8">
                <Link href="/">
                  <a 
                    className="text-2xl font-display font-bold text-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    Home
                  </a>
                </Link>
                <div className="h-px bg-white/10 my-2" />
                <Link href="/auth">
                  <a onClick={() => setIsMobileOpen(false)}>
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      Join the Den
                    </Button>
                  </a>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
