'use client';
import React from 'react';
import { Button } from './ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';

function HeroButton() {
  return (
    <section className="bg-gradient-to-r from-blue-100 to-indigo-100 py-12">
      <div className="container mx-auto text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight"
        >
          Discover Our Top Brands
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center"
        >
          <Link href="/brands" passHref>
            <Button
              asChild
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition-all duration-300 ease-in-out"
            >
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Browse Brands
              </motion.span>
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroButton;