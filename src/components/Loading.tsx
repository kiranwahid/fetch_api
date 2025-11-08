'use client';
import React from 'react';
import { motion } from 'framer-motion';

function LoadingSkeleton() {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-md p-6 animate-pulse border border-gray-100"
          >
            {/* Image Placeholder */}
            <div className="w-full h-48 bg-gray-200 rounded-lg mb-4"></div>

            {/* Title Placeholder */}
            <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-3"></div>

            {/* Price Placeholder */}
            <div className="h-5 bg-gray-200 rounded-md w-1/3 mb-3"></div>

            {/* Description Placeholder */}
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            </div>

            {/* Button Placeholder */}
            <div className="mt-4 h-10 bg-gray-200 rounded-lg w-1/2"></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default LoadingSkeleton;