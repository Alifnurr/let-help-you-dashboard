import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Filter, Search, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { MOCK_PRODUCTS, CATEGORIES, Category, Product } from '../lib/types';

interface ProductsProps {
  onNavigate: (page: string, productId?: string) => void;
  addToCart: (product: Product) => void;
}

const Products: React.FC<ProductsProps> = ({ onNavigate, addToCart }) => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = MOCK_PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Shop Our Collection</h1>
          <p className="text-muted-foreground">Explore {filteredProducts.length} unique products for your everyday needs.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 space-y-8">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold uppercase tracking-wider text-sm">Categories</h3>
                <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${activeCategory === cat ? 'bg-primary text-primary-foreground font-bold' : 'hover:bg-muted text-muted-foreground'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
              <h4 className="font-bold mb-2">Special Offer</h4>
              <p className="text-xs text-muted-foreground mb-4">Get free shipping on all orders over $150 this week!</p>
              <Button className="w-full text-xs h-8">Claim Now</Button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-grow space-y-8">
            <div className="flex flex-col sm:flex-row gap-4 justify-between">
              <div className="relative flex-grow max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border bg-background text-sm outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="text-xs h-10 gap-2">
                  Sort By <ChevronDown className="h-3 w-3" />
                </Button>
                <Button variant="outline" className="text-xs h-10 lg:hidden">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    key={product.id}
                  >
                    <Card className="overflow-hidden border-none shadow-sm hover:shadow-lg transition-all group h-full flex flex-col">
                      <div 
                        className="relative aspect-square overflow-hidden bg-slate-100 cursor-pointer"
                        onClick={() => onNavigate('product-detail', product.id)}
                      >
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <CardContent className="p-6 flex flex-col flex-grow">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold text-primary uppercase">{product.category}</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs font-medium">{product.rating}</span>
                          </div>
                        </div>
                        <h3 
                          className="text-lg font-bold mb-1 hover:text-primary transition-colors cursor-pointer"
                          onClick={() => onNavigate('product-detail', product.id)}
                        >
                          {product.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                        <div className="mt-auto flex items-center justify-between">
                          <p className="text-xl font-extrabold">${product.price}</p>
                          <Button size="sm" onClick={() => addToCart(product)}>Add</Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="bg-muted p-6 rounded-full mb-4">
                  <Search className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold">No products found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filters to find what you're looking for.</p>
                <Button variant="link" onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}>Clear all filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;