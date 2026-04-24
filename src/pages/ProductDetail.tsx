import React, { useState } from 'react';
import { Star, Truck, ShieldCheck, ArrowLeft, ShoppingCart, Minus, Plus, Share2, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { MOCK_PRODUCTS, Product } from '../lib/types';
import { toast } from 'sonner';

interface ProductDetailProps {
  productId: string | null;
  onNavigate: (page: string) => void;
  addToCart: (product: Product, quantity: number) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ productId, onNavigate, addToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const product = MOCK_PRODUCTS.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p>Product not found.</p>
        <Button onClick={() => onNavigate('products')}>Back to Shop</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <Button 
          variant="ghost" 
          className="mb-8 gap-2"
          onClick={() => onNavigate('products')}
        >
          <ArrowLeft className="h-4 w-4" /> Back to collection
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Product Image */}
          <div className="relative rounded-3xl overflow-hidden bg-slate-100 aspect-square shadow-xl">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute top-6 right-6 flex flex-col gap-3">
              <Button variant="secondary" size="icon" className="rounded-full bg-white shadow-md"><Heart className="h-5 w-5" /></Button>
              <Button variant="secondary" size="icon" className="rounded-full bg-white shadow-md"><Share2 className="h-5 w-5" /></Button>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`h-4 w-4 ${s <= Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}`} />
                  ))}
                </div>
                <span className="text-sm font-medium">{product.rating} ({product.reviews} reviews)</span>
              </div>
              <h1 className="text-4xl font-extrabold mb-4">{product.name}</h1>
              <div className="flex items-end gap-3 mb-6">
                <p className="text-3xl font-bold">${product.price}</p>
                <p className="text-muted-foreground text-sm mb-1 line-through">${(product.price * 1.2).toFixed(2)}</p>
                <div className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold bg-red-100 text-red-600">Save 20%</div>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-lg">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-slate-100 transition-colors border-r"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-slate-100 transition-colors border-l"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Button 
                  size="lg" 
                  className="flex-grow h-12 text-base font-bold shadow-lg"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border flex items-center gap-4">
                  <div className="p-2 bg-primary/5 rounded-full text-primary"><Truck className="h-5 w-5" /></div>
                  <div>
                    <p className="text-xs font-bold">Free Shipping</p>
                    <p className="text-[10px] text-muted-foreground">Orders over $100</p>
                  </div>
                </div>
                <div className="p-4 rounded-xl border flex items-center gap-4">
                  <div className="p-2 bg-primary/5 rounded-full text-primary"><ShieldCheck className="h-5 w-5" /></div>
                  <div>
                    <p className="text-xs font-bold">1 Year Warranty</p>
                    <p className="text-[10px] text-muted-foreground">Standard protection</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-8">
              <h3 className="font-bold mb-4">Product Features</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-primary" /> High-performance materials</li>
                <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-primary" /> Ergonomic design</li>
                <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-primary" /> Limited edition finish</li>
                <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-primary" /> Sustainable packaging</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;