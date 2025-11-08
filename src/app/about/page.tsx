'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import HeroSection from '@/components/HeroSection';
import { Button } from '@/components/ui/button';
import LoadingSkeleton from '@/components/Loading';
import { motion } from 'framer-motion';

interface Product {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
}

function AboutUs() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data.products);
        setError(null);
      } catch (error) {
        console.error('Error fetching products:', error);
        setError('Failed to load products. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <HeroSection
        title="About Us"
        subTitle="Meet our passionate team dedicated to delivering innovative shopping solutions."
        imageUrl="/About-Hero-IMG.avif"
      />

      {/* API Section */}
      <section className="container mx-auto px-6 py-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-8"
        >
          How We Fetch Products
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto text-center space-y-4"
        >
          <p className="text-lg text-gray-700 leading-relaxed">
            We source our products from the <strong>DummyJSON</strong> API, delivering real-time data on titles, descriptions, prices, and images for a dynamic shopping experience.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Our seamless integration ensures a fresh, up-to-date catalog, making it easy for you to explore and shop your favorite items. Below are some examples of our products:
          </p>
        </motion.div>
      </section>

      {/* Products Display */}
      <section className="container mx-auto px-6 py-8">
        {isLoading ? (
          <LoadingSkeleton />
        ) : error ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center rounded-2xl p-8 bg-red-50 shadow-md"
          >
            <p className="text-red-600 text-lg font-medium">{error}</p>
            <Button
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Try Again
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {products.slice(0, 4).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)' }}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative w-full h-48 mb-4">
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover rounded-lg transition-transform duration-300 hover:scale-105"
                    priority={index < 2}
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 line-clamp-1 mb-2">{product.title}</h3>
                <p className="text-green-600 font-medium text-lg mb-2">${product.price.toFixed(2)}</p>
                <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">{product.description}</p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>

      {/* Mission Section */}
      <section className="container mx-auto px-6 py-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-inner">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-8"
        >
          Our Mission
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto text-center space-y-4"
        >
          <p className="text-lg text-gray-700 leading-relaxed">
            We are committed to delivering quality products at unbeatable prices. Our mission is to provide a seamless shopping experience with intuitive interfaces, dynamic product displays, and a swift checkout process.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            From gadgets to fashion, we offer a curated selection of items to meet every need, ensuring satisfaction with every purchase.
          </p>
          <motion.a
            href="/products"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block mt-6 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-blue-700 transition-colors"
          >
            Explore Products
          </motion.a>
        </motion.div>
      </section>
    </div>
  );
}

export default AboutUs;