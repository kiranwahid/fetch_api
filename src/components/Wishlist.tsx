'use client';
import React from 'react';
import { FaTrashAlt } from 'react-icons/fa';
import Image from 'next/image';
import HeroSection from './HeroSection';
import { motion } from 'framer-motion';

interface WishlistProps {
  wishList: {
    id: number;
    title: string;
    description: string;
    price: number;
    thumbnail: string;
  }[];
  setWishList: React.Dispatch<
    React.SetStateAction<
      {
        id: number;
        title: string;
        description: string;
        price: number;
        thumbnail: string;
      }[]
    >
  >;
}

function Wishlist({ wishList, setWishList }: WishlistProps) {
  const handleRemoveFromWishlist = (productId: number) => {
    setWishList((previousWishlist) =>
      previousWishlist.filter((product) => product.id !== productId)
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <HeroSection
        title="Your Wishlist"
        subTitle="Discover your favorite products and save them for later."
        imageUrl="Wishlist-Hero-IMG.avif"
      />

      {/* Wishlist Grid */}
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {wishList.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-16"
          >
            <h2 className="text-3xl font-bold text-gray-800">Your Wishlist is Empty</h2>
            <p className="text-gray-500 mt-2 text-lg">
              Start adding products to your wishlist to keep track of your favorites!
            </p>
            <motion.a
              href="/products"
              whileHover={{ scale: 1.05 }}
              className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Explore Products
            </motion.a>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {wishList.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -5 }}
                className="relative bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-shadow group"
              >
                <div className="relative">
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded-lg transform group-hover:scale-105 transition-transform duration-300"
                    priority={wishList.indexOf(product) < 4} // Prioritize first 4 images
                  />
                  {/* Remove from Wishlist Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleRemoveFromWishlist(product.id)}
                    className="absolute top-2 right-2 bg-red-100 p-2 rounded-full text-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    aria-label={`Remove ${product.title} from wishlist`}
                  >
                    <FaTrashAlt size={16} />
                  </motion.button>
                </div>

                {/* Product Details */}
                <div className="mt-4 space-y-2">
                  <h2 className="text-xl font-semibold text-gray-900 line-clamp-1">
                    {product.title}
                  </h2>
                  <p className="text-green-600 font-medium text-lg">
                    ${product.price.toFixed(2)}
                  </p>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {product.description}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full mt-3 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;