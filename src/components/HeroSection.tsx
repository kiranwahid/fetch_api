'use client';
import React from 'react';
import { motion } from 'framer-motion';

interface HeroSectionProps {
  title: string;
  subTitle: string;
  imageUrl: string;
}

function HeroSection({ title, subTitle, imageUrl }: HeroSectionProps) {
  return (
    <div
      className="relative h-[70vh] min-h-[400px] flex flex-col items-center justify-center bg-center bg-cover bg-no-repeat"
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      {/* Overlay with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 text-center px-6 py-12 max-w-3xl mx-auto"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto"
        >
          {subTitle}
        </motion.p>
        <motion.a
          href="/products"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:bg-blue-700 transition-colors"
        >
          Shop Now
        </motion.a>
      </motion.div>
    </div>
  );
}

export default HeroSection;