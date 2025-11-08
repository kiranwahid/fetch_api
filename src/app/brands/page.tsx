'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import HeroSection from '@/components/HeroSection';
import { motion } from 'framer-motion';

interface Product {
  brand: string;
  thumbnail: string;
}

interface Brand {
  id: string;
  name: string;
  logo: string;
  products: number;
}

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchBrands() {
      try {
        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();

        // Extract unique brands and create brand objects
        const uniqueBrands = Array.from(
          new Set(data.products.map((product: Product) => product.brand)) as Set<string>
        ).map((brandName) => ({
          id: String(brandName).toLowerCase().replace(/\s+/g, '-'),
          name: brandName,
          logo: data.products.find((p: Product) => p.brand === brandName)?.thumbnail || '/placeholder-brand.png',
          products: data.products.filter((p: Product) => p.brand === brandName).length,
        }));

        setBrands(uniqueBrands);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching brands:', error);
        setIsLoading(false);
      }
    }
    fetchBrands();
  }, []);

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex justify-center items-center min-h-screen bg-gray-50"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </motion.div>
    );
  }

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <HeroSection
        title="Discover Our Brands"
        subTitle="Explore our curated selection of top-tier brands for quality and style."
        imageUrl="/Brand-Hero-IMG.jpeg"
      />

      {/* Brands Grid */}
      <div className="container mx-auto px-6 py-16 max-w-7xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          {brands.map((brand) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: brand.products % 4 * 0.1 }}
              whileHover={{ y: -10, boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)' }}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group"
              onClick={() => router.push(`/brands/${brand.id}`)}
            >
              <div className="relative h-48 mb-4">
                <Image
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  fill
                  className="object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
                  priority={brand.products <= 4}
                />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 text-center mb-2">{brand.name}</h2>
              <p className="text-gray-600 text-sm text-center">
                {brand.products} {brand.products === 1 ? 'Product' : 'Products'}
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="mt-4 text-center"
              >
                <span className="inline-block text-blue-600 font-medium hover:text-blue-700 transition-colors">
                  Explore Brand
                </span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}