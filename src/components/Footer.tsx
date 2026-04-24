import React from 'react';
import { Store, Facebook, Twitter, Instagram, CreditCard } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full border-t bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Store className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">LuxeStore</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your premier destination for high-quality electronics, fashion, and home essentials. Experience the future of shopping with LuxeStore.
            </p>
            <div className="flex gap-4">
              <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer" />
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer" />
              <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer" />
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">Shop</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer" onClick={() => onNavigate('products')}>All Products</li>
              <li className="hover:text-primary cursor-pointer">Best Sellers</li>
              <li className="hover:text-primary cursor-pointer">New Arrivals</li>
              <li className="hover:text-primary cursor-pointer">Sale & Offers</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer">Help Center</li>
              <li className="hover:text-primary cursor-pointer">Shipping Policy</li>
              <li className="hover:text-primary cursor-pointer">Returns & Exchanges</li>
              <li className="hover:text-primary cursor-pointer">Track My Order</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider">Newsletter</h3>
            <p className="text-sm text-muted-foreground">Subscribe to get special offers and updates.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full rounded-l-md border bg-background px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary"
              />
              <button className="rounded-r-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">
                Join
              </button>
            </div>
            <div className="flex gap-2 pt-2 text-muted-foreground">
              <CreditCard className="h-5 w-5" />
              <span className="text-xs">Secure Payments Powered by Stripe</span>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} LuxeStore E-commerce. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;