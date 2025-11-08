'use client';
import Link from 'next/link';
import React from 'react';
import { FaTags, FaShoppingCart, FaHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';

const categories = [
  {
    id: 1,
    icon: <FaTags />,
    name: 'Browse Products',
    link: '/products',
    color: '#2563eb',
    gradient: 'from-blue-500 to-blue-700',
  },
  {
    id: 2,
    icon: <FaShoppingCart />,
    name: 'View Cart',
    link: '/Cart',
    color: '#16a34a',
    gradient: 'from-green-500 to-green-700',
  },
  {
    id: 3,
    icon: <FaHeart />,
    name: 'Wishlist',
    link: '/Wishlist',
    color: '#ca8a04',
    gradient: 'from-yellow-500 to-yellow-700',
  },
];

function ShopByCategories() {
  return (
    <section className="container mx-auto px-6 py-16 bg-gray-50">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12"
      >
        Shop by Category
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: category.id * 0.1 }}
            whileHover={{ y: -10, scale: 1.05 }}
            className={`relative flex flex-col items-center justify-center p-8 bg-gradient-to-br ${category.gradient} rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-white overflow-hidden`}
          >
            {/* Background Overlay for Subtle Effect */}
            <div className="absolute inset-0 bg-black/10 z-0" />
            
            {/* Icon */}
            <motion.div
              whileHover={{ rotate: 10 }}
              className="text-5xl mb-4 z-10"
            >
              {category.icon}
            </motion.div>

            {/* Category Name */}
            <h3 className="text-2xl font-semibold mb-3 z-10">{category.name}</h3>

            {/* Description */}
            <p className="text-white/80 text-center text-sm mb-4 z-10">
              Explore our exclusive collection of {category.name.toLowerCase()}.
            </p>

            {/* Link Button */}
            <Link href={category.link} passHref>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-900 px-6 py-2 rounded-full font-medium shadow-md hover:bg-gray-100 transition-colors z-10"
              >
                Shop Now
              </motion.button>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default ShopByCategories;