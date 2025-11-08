'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';
import HeroSection from '@/components/HeroSection';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface Product {
  id: number;
  name: string;
  description: string;
  thumbnail: string;
  price: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        setProducts(data.products);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setError('Failed to load products. Please try again later.');
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product: Product) => {
    const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingProduct = storedCart.find((item: Product) => item.id === product.id);
    if (existingProduct) {
      const updatedCart = storedCart.map((item: Product & { quantity?: number }) =>
        item.id === product.id ? { ...item, quantity: (item.quantity || 0) + 1 } : item
      );
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    } else {
      const updatedCart = [...storedCart, { ...product, quantity: 1 }];
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    }
    alert(`${product.name} added to cart`);
  };

  const handleAddToWishlist = (product: Product) => {
    const storedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const existingWishlist = storedWishlist.find((item: Product) => item.id === product.id);
    if (!existingWishlist) {
      const updatedWishlist = [...storedWishlist, product];
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
      alert(`${product.name} added to wishlist`);
    } else {
      alert(`${product.name} is already in your wishlist`);
    }
  };

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <HeroSection
        title="Our Products"
        subTitle="Discover a wide range of premium products curated just for you."
        imageUrl="/Products-Hero-IMG.avif"
      />

      {/* Products Grid */}
      <div className="container mx-auto px-6 py-16 max-w-7xl">
        {isLoading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center items-center min-h-[400px]"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
            />
          </motion.div>
        ) : error ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-2xl text-red-600 bg-red-100 p-6 rounded-lg"
          >
            {error}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          >
            {products.map((product: Product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: product.id % 4 * 0.1 }}
                whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)' }}
                className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 group"
              >
                <div className="relative h-56">
                  <Image
                    src={product.thumbnail}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    priority={product.id <= 4}
                  />
                  {/* Action Buttons */}
  
                  <div className="absolute top-3 right-3 flex gap-2">
                    <Button
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-yellow-50 transition-colors"
                      onClick={() => handleAddToCart(product)}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      <FaShoppingCart className="text-blue-600" size={18} />
                    </Button>
                    <Button
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-red-50 transition-colors"
                      onClick={() => handleAddToWishlist(product)}
                      aria-label={`Add ${product.name} to wishlist`}
                    >
                      <FaHeart className="text-red-600" size={18} />
                    </Button>
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  <h2 className="text-xl font-semibold text-gray-900 line-clamp-1">{product.name}</h2>
                  <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-green-600">${product.price.toFixed(2)}</span>
                    <Link href={`/products/${product.id}`} passHref>
                      <Button
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                        aria-label={`View details for ${product.name}`}
                      >
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}