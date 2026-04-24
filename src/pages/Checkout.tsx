import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, CreditCard, Truck, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { CartItem } from '../lib/types';
import { toast } from 'sonner';

interface CheckoutProps {
  cart: CartItem[];
  onNavigate: (page: string) => void;
  clearCart: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, onNavigate, clearCart }) => {
  const [isOrdered, setIsOrdered] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdered(true);
    clearCart();
    toast.success('Order placed successfully!');
  };

  if (isOrdered) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="bg-green-100 p-8 rounded-full mb-6 inline-block">
            <CheckCircle className="h-20 w-20 text-green-600" />
          </div>
          <h2 className="text-4xl font-extrabold mb-4">Thank You for Your Order!</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto">
            We've received your order and are processing it. You'll receive a confirmation email shortly.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" onClick={() => onNavigate('home')}>Go to Home</Button>
            <Button size="lg" variant="outline" onClick={() => onNavigate('products')}>Continue Shopping</Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4">
        <Button 
          variant="ghost" 
          className="mb-8 gap-2"
          onClick={() => onNavigate('cart')}
        >
          <ArrowLeft className="h-4 w-4" /> Back to Cart
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Truck className="h-6 w-6 text-primary" /> Shipping Information
              </h2>
              <form onSubmit={handlePlaceOrder} className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-2">
                  <label className="text-sm font-bold">Full Name</label>
                  <input required className="w-full p-3 rounded-xl border bg-slate-50 outline-none focus:ring-2 focus:ring-primary/20" placeholder="John Doe" />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-sm font-bold">Email Address</label>
                  <input required type="email" className="w-full p-3 rounded-xl border bg-slate-50 outline-none focus:ring-2 focus:ring-primary/20" placeholder="john@example.com" />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-sm font-bold">Street Address</label>
                  <input required className="w-full p-3 rounded-xl border bg-slate-50 outline-none focus:ring-2 focus:ring-primary/20" placeholder="123 Modern Ave" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">City</label>
                  <input required className="w-full p-3 rounded-xl border bg-slate-50 outline-none focus:ring-2 focus:ring-primary/20" placeholder="New York" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Postal Code</label>
                  <input required className="w-full p-3 rounded-xl border bg-slate-50 outline-none focus:ring-2 focus:ring-primary/20" placeholder="10001" />
                </div>
                
                <div className="col-span-2 mt-8">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-t pt-8">
                    <CreditCard className="h-6 w-6 text-primary" /> Payment Details
                  </h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold">Card Number</label>
                      <input required className="w-full p-3 rounded-xl border bg-slate-50 outline-none focus:ring-2 focus:ring-primary/20" placeholder="**** **** **** 4242" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-bold">Expiry Date</label>
                        <input required className="w-full p-3 rounded-xl border bg-slate-50 outline-none focus:ring-2 focus:ring-primary/20" placeholder="MM / YY" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold">CVV</label>
                        <input required className="w-full p-3 rounded-xl border bg-slate-50 outline-none focus:ring-2 focus:ring-primary/20" placeholder="***" />
                      </div>
                    </div>
                  </div>
                </div>

                <Button type="submit" size="lg" className="col-span-2 mt-8 h-12 text-base font-bold shadow-lg">
                  Place Order - ${total.toFixed(2)}
                </Button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="p-8 border-none shadow-xl">
              <h2 className="text-xl font-bold mb-6 border-b pb-4">Order Summary</h2>
              <div className="max-h-[300px] overflow-y-auto mb-6 pr-2 space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-3 text-sm border-t pt-4">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-lg font-extrabold pt-2">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </Card>

            <div className="flex items-center gap-4 text-muted-foreground text-xs justify-center">
              <div className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-green-500" /> SSL Secured</div>
              <div className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-green-500" /> Trusted Payments</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;