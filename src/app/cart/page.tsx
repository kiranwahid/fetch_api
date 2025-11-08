'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import HeroSection from '@/components/HeroSection';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { FaMinus, FaPlus, FaTrash, FaShoppingBag } from 'react-icons/fa';

interface CartItem {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
  quantity: number;
}

function Cart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const router = useRouter();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(storedCart);
  }, []);

  const updateCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const handleQuantityChange = (productId: number, increment: boolean) => {
    const updatedCart = cart
      .map((item) => {
        if (item.id === productId) {
          const newQuantity = increment ? item.quantity + 1 : item.quantity - 1;
          return { ...item, quantity: Math.max(1, newQuantity) };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);
    updateCart(updatedCart);
  };

  const handleRemoveItem = (productId: number) => {
    const updatedCart = cart.filter((item) => item.id !== productId);
    updateCart(updatedCart);
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty. Please add items to your cart before checking out.');
      return;
    }
    router.push('/products');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection
        title="Your Cart"
        subTitle="Review and manage your selected items."
        imageUrl="Cart-Hero-IMG.avif"
        
      />
      <div className="container mx-auto px-4 py-12">
        <AnimatePresence>
          {cart.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-16 bg-white rounded-xl shadow-md"
            >
              <FaShoppingBag className="mx-auto text-5xl text-gray-400 mb-6 animate-pulse" />
              <h2 className="text-3xl font-bold text-gray-600 mb-4">Your Cart is Empty</h2>
              <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
                Explore our collection and add items to your cart!
              </p>
              <Button
                onClick={() => router.push('/products')}
                className="bg-blue-600 text-white px-10 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-sm"
              >
                Shop Now
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-3"
            >
              <div className="lg:col-span-2">
                <motion.div
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="relative bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative w-full sm:w-32 h-32 flex-shrink-0">
                          <Image
                            src={item.thumbnail}
                            alt={item.title}
                            layout="fill"
                            objectFit="cover"
                            className="rounded-lg transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                        </div>
                        <div className="flex-grow">
                          <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                          <p className="text-lg font-bold text-blue-600">${item.price.toFixed(2)}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() => handleQuantityChange(item.id, false)}
                            className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all duration-300"
                            disabled={item.quantity <= 1}
                          >
                            <FaMinus className="text-gray-600" />
                          </Button>
                          <span className="text-gray-800 font-medium w-8 text-center">{item.quantity}</span>
                          <Button
                            onClick={() => handleQuantityChange(item.id, true)}
                            className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all duration-300"
                          >
                            <FaPlus className="text-gray-600" />
                          </Button>
                        </div>
                        <Button
                          onClick={() => handleRemoveItem(item.id)}
                          className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-300"
                        >
                          <FaTrash className="text-sm" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-1"
              >
                <div className="bg-white rounded-xl shadow-md p-6 sticky top-4">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Order Summary</h2>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal:</span>
                      <span>${calculateTotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Shipping:</span>
                      <span>Free</span>
                    </div>
                    <div className="border-t pt-3 mt-3">
                      <div className="flex justify-between text-gray-800 font-semibold">
                        <span>Total:</span>
                        <span>${calculateTotal().toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={handleCheckout}
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-sm"
                  >
                    Proceed to Checkout
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Cart;