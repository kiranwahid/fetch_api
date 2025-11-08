'use client';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';

// Define product interface for type safety
interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  stock: number;
  rating: number;
  brand: string;
  category: string;
  images: string[];
}

function DynamicProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        
        if (!response.ok) {
          throw new Error('Product not found');
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Failed to load product details');
        if (err instanceof Error && err.message === 'Product not found') {
          notFound();
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center text-2xl text-red-600 bg-red-100 p-6 rounded-lg">
          {error || 'Product not found'}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-12 max-w-7xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-2xl shadow-xl p-8">
        {/* Product Image */}
        <div className="relative">
          <Image
            src={product.thumbnail}
            alt={product.title}
            width={600}
            height={600}
            className="w-full rounded-2xl shadow-lg object-cover transform hover:scale-105 transition-transform duration-300"
            priority
          />
          <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-semibold">
            {product.rating.toFixed(1)} ⭐
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-gray-900">{product.title}</h1>
          <p className="text-2xl font-semibold text-green-600">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-500 text-sm">Brand</p>
              <p className="text-gray-900 font-medium">{product.brand}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Category</p>
              <p className="text-gray-900 font-medium">{product.category}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Stock</p>
              <p className="text-gray-900 font-medium">
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Availability</p>
              <p className="text-gray-900 font-medium">
                {product.stock > 0 ? 'Available' : 'Unavailable'}
              </p>
            </div>
          </div>

          {/* Add to Cart Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`w-full py-3 rounded-lg text-white font-semibold text-lg transition-colors duration-300 ${
              product.stock > 0
                ? 'bg-blue-600 hover:bg-blue-700'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
            disabled={product.stock === 0}
          >
            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </motion.button>

          {/* Delivery & Warranty Info */}
          <div className="bg-gray-50 p-6 rounded-lg space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">Delivery & Warranty</h3>
            <p className="text-gray-600">
              <span className="font-medium">Free Delivery:</span> Within 3-5 business days. Express shipping available.
            </p>
            <p className="text-gray-600">
              <span className="font-medium">Warranty:</span> 12-month manufacturer warranty included.
            </p>
          </div>
        </div>
      </div>

      {/* Additional Images */}
      {product.images?.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">More Images</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {product.images.map((image, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="relative overflow-hidden rounded-lg shadow-md"
              >
                <Image
                  src={image}
                  alt={`${product.title} - Image ${index + 1}`}
                  width={200}
                  height={200}
                  className="w-full h-48 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default DynamicProductDetail;