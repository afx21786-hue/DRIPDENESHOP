import { Link, useLocation } from "wouter";
import { Search, Menu, SlidersHorizontal, MapPin, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState, useEffect } from "react";
import CartSidebar from "@/components/CartSidebar";
import { useShop } from "@/lib/shop-context";
import { MOCK_SHOPS } from "@/lib/mockData";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const KERALA_DISTRICTS = [
  "Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", 
  "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", 
  "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"
];

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { 
    searchTerm, setSearchTerm, 
    selectedCategory, setSelectedCategory,
    selectedLocation, setSelectedLocation 
  } = useShop();
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = Array.from(new Set(MOCK_SHOPS.map(s => s.category)));
  const specificLocations = Array.from(new Set(MOCK_SHOPS.map(s => s.address.split(',')[0].trim())));
  const showFilters = location === "/";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 group shrink-0">
            <span className="font-display font-bold text-xl tracking-tighter text-foreground dark:bg-gradient-to-r dark:from-primary dark:to-accent dark:bg-clip-text dark:text-transparent">
              DripDen
            </span>
          </a>
        </Link>

        {/* Search Bar (Center) */}
        {location !== "/auth" && (
          <div className="flex-1 max-w-md relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              type="text" 
              placeholder="Search for shops, brands, or heat..." 
              className="w-full bg-muted/50 border-border/50 pl-10 rounded-full focus-visible:ring-primary/50 transition-all hover:bg-muted/80 text-foreground placeholder:text-muted-foreground"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* Mobile Search Trigger */}
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary sm:hidden">
            <Search className="w-5 h-5" />
          </Button>
          
          {/* Theme Toggle */}
          {mounted && (
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-muted-foreground hover:text-primary hidden sm:flex"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          )}
          
          {/* Filters - Show near cart */}
          {showFilters && (
            <>
              {/* Location Filter */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className={`text-muted-foreground hover:text-primary ${selectedLocation ? "text-primary bg-primary/10" : ""}`}>
                    <MapPin className="w-5 h-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-card border-white/10 backdrop-blur-xl max-h-[300px] overflow-y-auto">
                  <DropdownMenuLabel>Filter by Location</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-white/10" />
                  <DropdownMenuCheckboxItem 
                    checked={selectedLocation === null}
                    onCheckedChange={() => setSelectedLocation(null)}
                  >
                    All Locations
                  </DropdownMenuCheckboxItem>
                  
                  <DropdownMenuLabel className="text-xs text-muted-foreground mt-2">Cities / Places</DropdownMenuLabel>
                  {specificLocations.map(loc => (
                    <DropdownMenuCheckboxItem
                      key={loc}
                      checked={selectedLocation === loc}
                      onCheckedChange={() => setSelectedLocation(loc === selectedLocation ? null : loc)}
                    >
                      {loc}
                    </DropdownMenuCheckboxItem>
                  ))}

                  <DropdownMenuSeparator className="bg-white/10 my-2" />
                  <DropdownMenuLabel className="text-xs text-muted-foreground">Districts</DropdownMenuLabel>
                  {KERALA_DISTRICTS.map(district => (
                    <DropdownMenuCheckboxItem
                      key={district}
                      checked={selectedLocation === district}
                      onCheckedChange={() => setSelectedLocation(district === selectedLocation ? null : district)}
                    >
                      {district}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Category Filter */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className={`text-muted-foreground hover:text-primary ${selectedCategory ? "text-primary bg-primary/10" : ""}`}>
                    <SlidersHorizontal className="w-5 h-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-card border-white/10 backdrop-blur-xl">
                  <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-white/10" />
                  <DropdownMenuCheckboxItem 
                    checked={selectedCategory === null}
                    onCheckedChange={() => setSelectedCategory(null)}
                  >
                    All Shops
                  </DropdownMenuCheckboxItem>
                  {categories.map(cat => (
                    <DropdownMenuCheckboxItem
                      key={cat}
                      checked={selectedCategory === cat}
                      onCheckedChange={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                    >
                      {cat}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}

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
                
                {/* Mobile Theme Toggle */}
                {mounted && (
                  <div className="flex items-center justify-between">
                    <span className="text-foreground">Theme</span>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-muted-foreground hover:text-primary"
                      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    >
                      {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </Button>
                  </div>
                )}
                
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
