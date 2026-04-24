import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Zap
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { MOCK_PRODUCTS, Product } from '../lib/types';

interface HomeProps {
  onNavigate: (page: string, productId?: string) => void;
  addToCart: (product: Product) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, addToCart }) => {
  const featuredProducts = MOCK_PRODUCTS.filter(p => p.isFeatured);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/5885dcb5-d424-465c-b499-a20a055c9cc9/ecommerce-hero-4608af7d-1777012065936.webp"
            alt="E-commerce Hero" 
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container relative z-10 mx-auto px-4 h-full flex items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <div className="mb-6 inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Summer Sale - Up to 50% Off
            </div>
            <h1 className="mb-6 text-6xl font-extrabold tracking-tight">
              Elevate Your <span className="text-primary">Lifestyle</span> with LuxeStore
            </h1>
            <p className="mb-8 text-xl text-slate-100 leading-relaxed">
              Discover our curated collection of premium electronics, fashion, and home essentials. 
              Quality you can trust, delivered to your doorstep.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="h-12 px-8 text-base font-semibold" onClick={() => onNavigate('products')}>
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="h-12 border-white/40 px-8 text-base font-semibold text-white hover:bg-white/20">
                View Collections
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-background py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            {[
              { label: 'Free Shipping', desc: 'On orders over $100', icon: Truck },
              { label: 'Secure Payment', desc: '100% secure checkout', icon: ShieldCheck },
              { label: 'Easy Returns', desc: '30-day money back', icon: RotateCcw },
              { label: '24/7 Support', desc: 'Dedicated help desk', icon: Zap },
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-bold">{feature.label}</div>
                  <div className="text-xs text-muted-foreground">{feature.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Featured Arrivals</h2>
              <p className="text-muted-foreground mt-2">Handpicked products for the modern explorer.</p>
            </div>
            <Button variant="link" className="font-semibold" onClick={() => onNavigate('products')}>
              See all products <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <Card className="overflow-hidden border-none shadow-sm hover:shadow-xl transition-all h-full flex flex-col">
                  <div className="relative aspect-square overflow-hidden bg-slate-100" onClick={() => onNavigate('product-detail', product.id)}>
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <Button 
                      variant="secondary" 
                      size="sm" 
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 backdrop-blur-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                    >
                      Quick Add
                    </Button>
                  </div>
                  <CardContent className="p-6 flex flex-col flex-grow" onClick={() => onNavigate('product-detail', product.id)}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-primary uppercase">{product.category}</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-medium">{product.rating}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                    <p className="text-xl font-extrabold mt-auto">${product.price}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="bg-primary py-24 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-extrabold tracking-tight">Join the Luxe Community</h2>
              <p className="text-xl text-primary-foreground/80">
                Subscribe to our newsletter and receive a 10% discount on your first order. 
                Be the first to know about new drops and exclusive offers.
              </p>
              <div className="flex gap-4 max-w-md">
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="flex-grow rounded-lg border-none bg-white px-6 py-4 text-black outline-none"
                />
                <Button size="lg" variant="secondary" className="h-auto px-8 font-bold">Subscribe</Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/5885dcb5-d424-465c-b499-a20a055c9cc9/product-watch-tech-9fe446cb-1777012066442.webp" 
                  alt="Lifestyle" 
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;