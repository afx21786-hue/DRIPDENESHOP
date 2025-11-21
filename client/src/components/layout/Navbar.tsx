import { Link, useLocation } from "wouter";
import { Search, Menu, SlidersHorizontal, MapPin, Sun, Moon, X, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState, useEffect } from "react";
import CartSidebar from "@/components/CartSidebar";
import { useShop } from "@/lib/shop-context";
import { useTheme } from "next-themes";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { Shop } from "@shared/schema";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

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
  const [location, setLocation] = useLocation();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      setLocation('/');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  const { data: shops = [] } = useQuery<Shop[]>({ 
    queryKey: ["/api/shops"]
  });

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = Array.from(new Set(shops.map(s => s.category)));
  const specificLocations = Array.from(new Set(shops.map(s => s.address.split(',')[0].trim())));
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
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={`text-muted-foreground hover:text-primary ${(selectedCategory || selectedLocation) ? "text-primary bg-primary/10" : ""}`}
                >
                  <SlidersHorizontal className="w-5 h-5" />
                  {(selectedCategory || selectedLocation) && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
                  )}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md bg-background/80 backdrop-blur-xl border-white/10">
                <DialogHeader>
                  <DialogTitle className="font-display text-xl">Filter Shops</DialogTitle>
                </DialogHeader>
                
                <Tabs defaultValue="category" className="w-full mt-4">
                  <TabsList className="w-full grid grid-cols-2 bg-muted/50">
                    <TabsTrigger value="category">Category</TabsTrigger>
                    <TabsTrigger value="location">Location</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="category" className="mt-4 space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                    <div className="flex flex-wrap gap-2">
                      <Badge 
                        variant={selectedCategory === null ? "default" : "outline"}
                        className="cursor-pointer px-3 py-1.5 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                        onClick={() => setSelectedCategory(null)}
                      >
                        All Categories
                      </Badge>
                      {categories.map(cat => (
                        <Badge 
                          key={cat}
                          variant={selectedCategory === cat ? "default" : "outline"}
                          className="cursor-pointer px-3 py-1.5 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                          onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                        >
                          {cat}
                        </Badge>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="location" className="mt-4 space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">Quick Select</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge 
                          variant={selectedLocation === null ? "default" : "outline"}
                          className="cursor-pointer px-3 py-1.5 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                          onClick={() => setSelectedLocation(null)}
                        >
                          Everywhere
                        </Badge>
                        {specificLocations.map(loc => (
                          <Badge 
                            key={loc}
                            variant={selectedLocation === loc ? "default" : "outline"}
                            className="cursor-pointer px-3 py-1.5 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                            onClick={() => setSelectedLocation(loc === selectedLocation ? null : loc)}
                          >
                            {loc}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">Districts</h4>
                      <div className="flex flex-wrap gap-2">
                        {KERALA_DISTRICTS.map(district => (
                          <Badge 
                            key={district}
                            variant={selectedLocation === district ? "default" : "outline"}
                            className="cursor-pointer px-3 py-1.5 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                            onClick={() => setSelectedLocation(district === selectedLocation ? null : district)}
                          >
                            {district}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="mt-6 flex justify-end">
                  <DialogClose asChild>
                    <Button className="w-full sm:w-auto">
                      Show Results
                    </Button>
                  </DialogClose>
                </div>
              </DialogContent>
            </Dialog>
          )}

          <CartSidebar />

          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hidden sm:flex text-muted-foreground hover:text-primary">
                  <User className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">Account</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {currentUser.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} data-testid="button-logout">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login">
              <Button variant="outline" size="sm" className="hidden sm:flex border-white/10 hover:bg-white/5 hover:text-primary" data-testid="button-signin">
                Sign In
              </Button>
            </Link>
          )}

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
                
                {currentUser ? (
                  <>
                    <div className="flex flex-col gap-2">
                      <span className="text-sm text-muted-foreground">Signed in as</span>
                      <span className="text-sm font-medium truncate">{currentUser.email}</span>
                    </div>
                    <Button 
                      variant="outline" 
                      className="w-full" 
                      onClick={() => {
                        handleLogout();
                        setIsMobileOpen(false);
                      }}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </Button>
                  </>
                ) : (
                  <Link href="/login">
                    <a onClick={() => setIsMobileOpen(false)}>
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        Sign In
                      </Button>
                    </a>
                  </Link>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
