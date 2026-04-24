import React from 'react';
import { ShoppingCart, Menu, Search, User, Store } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, cartCount }) => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => onNavigate('home')}
        >
          <div className="bg-primary p-1.5 rounded-lg">
            <Store className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-primary">LuxeStore</h1>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold -mt-1">Premium E-shop</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => onNavigate('home')}
            className={`text-sm font-medium transition-colors hover:text-primary ${currentPage === 'home' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate('products')}
            className={`text-sm font-medium transition-colors hover:text-primary ${currentPage === 'products' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            Shop All
          </button>
          <button 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Categories
          </button>
          <button 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            New Arrivals
          </button>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden sm:flex items-center bg-muted rounded-full px-3 py-1.5">
            <Search className="h-4 w-4 text-muted-foreground mr-2" />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="bg-transparent border-none outline-none text-sm w-24 lg:w-48"
            />
          </div>
          
          <Button variant="ghost" size="icon" className="relative" onClick={() => onNavigate('cart')}>
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] rounded-full font-bold"
              >
                {cartCount}
              </Badge>
            )}
          </Button>

          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
          </Button>
          
          <div className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;