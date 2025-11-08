'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import HeroSection from '@/components/HeroSection';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { FaShoppingCart, FaTrash, FaHeart } from 'react-icons/fa';

interface WishlistItem {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
  brand: string;
}

export default function WishList() {
  const [wishList, setWishList] = useState<WishlistItem[]>([]);
  const router = useRouter();

  useEffect(() => {
    const storedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setWishList(storedWishlist);
  }, []);

  const removeWishlist = (productId: number) => {
    const updateWishlist = wishList.filter((item) => item.id !== productId);
    setWishList(updateWishlist);
    localStorage.setItem('wishlist', JSON.stringify(updateWishlist));
  };

  const moveToCart = (product: WishlistItem) => {
    const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingProduct = storedCart.find((item: WishlistItem) => item.id === product.id);

    if (existingProduct) {
      const updateProduct = storedCart.map((item: WishlistItem & { quantity?: number }) =>
        item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
      );
      localStorage.setItem('cart', JSON.stringify(updateProduct));
    } else {
      const updatedCart = [...storedCart, { ...product, quantity: 1 }];
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    }

    removeWishlist(product.id);
    router.push('/cart');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection
        title="Your Wishlist"
        subTitle="Save your favorite products for later."
        imageUrl="Wishlist-Hero-IMG.avif"
        
      />

      <div className="container mx-auto px-4 py-12">
        <AnimatePresence>
          {wishList.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-16 bg-white rounded-xl shadow-md"
            >
              <FaHeart className="mx-auto text-5xl text-gray-400 mb-6 animate-pulse" />
              <h2 className="text-3xl font-bold text-gray-700 mb-4">Your Wishlist is Empty</h2>
              <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
                Add products to your wishlist to keep track of items you love!
              </p>
              <Button
                onClick={() => router.push('/products')}
                className="bg-blue-500 text-white px-10 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-sm"
              >
                Browse Products
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
            >
              {wishList.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="relative h-56">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-500 ease-in-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-2 line-clamp-1 group-hover:text-blue-500 transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.description}</p>
                    <div className="text-gray-500 text-sm mb-4 space-y-1">
                      <p className="capitalize">Category: {item.category}</p>
                      <p>Brand: {item.brand}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-blue-600">${item.price.toFixed(2)}</span>
                      <div className="flex space-x-3">
                        <Button
                          onClick={() => moveToCart(item)}
                          className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-sm"
                          title="Move to Cart"
                        >
                          <FaShoppingCart size={18} />
                        </Button>
                        <Button
                          onClick={() => removeWishlist(item.id)}
                          className="p-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-300 shadow-sm"
                          title="Remove from Wishlist"
                        >
                          <FaTrash size={18} />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <motion.div
                    className="absolute top-4 right-4 bg-gray-100 p-2 rounded-full"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaHeart className="text-red-600" />
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}