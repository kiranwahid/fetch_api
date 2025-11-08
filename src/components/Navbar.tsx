'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from './ui/button';
import {
  FaHome,
  FaTags,
  FaInfoCircle,
  FaStore,
  FaShoppingCart,
  FaHeart,
  FaBars,
  FaTimes,
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateCounts = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
      setCartCount(cart.length);
      setWishlistCount(wishlist.length);
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    updateCounts();
    window.addEventListener('storage', updateCounts);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('storage', updateCounts);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-gradient-to-r from-blue-600 to-blue-800 shadow-xl'
          : 'bg-white/95 backdrop-blur-md'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            href="/"
            className={`text-3xl font-bold transition-colors ${
              isScrolled ? 'text-white' : 'text-blue-600 hover:text-blue-700'
            }`}
          >
            E-Store
          </Link>

          {/* Mobile Menu Button */}
          <Button
            className={`md:hidden p-2 rounded-full ${
              isScrolled
                ? 'text-white hover:bg-white/20'
                : 'text-gray-600 hover:bg-blue-50'
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            variant="ghost"
          >
            {isMenuOpen ? (
              <FaTimes className="h-6 w-6" />
            ) : (
              <FaBars className="h-6 w-6" />
            )}
          </Button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {[
              { href: '/', icon: FaHome, label: 'Home' },
              { href: '/about', icon: FaInfoCircle, label: 'About' },
              { href: '/products', icon: FaStore, label: 'Products' },
              { href: '/brands', icon: FaTags, label: 'Brands' },
            ].map(({ href, icon: Icon, label }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center space-x-2 text-lg font-medium transition-colors ${
                  isScrolled
                    ? 'text-white hover:text-blue-200'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                <Icon className="h-5 w-5" />
                <motion.span
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  {label}
                </motion.span>
              </Link>
            ))}
          </div>

          {/* Cart and Wishlist Icons */}
          <div className="hidden md:flex items-center space-x-6">
            {[
              { href: '/wishlist', icon: FaHeart, count: wishlistCount },
              { href: '/cart', icon: FaShoppingCart, count: cartCount },
            ].map(({ href, icon: Icon, count }) => (
              <Link
                key={href}
                href={href}
                className={`relative p-3 rounded-full transition-all ${
                  isScrolled
                    ? 'text-white hover:bg-white/20'
                    : 'text-gray-600 hover:bg-blue-50'
                }`}
              >
                <motion.div whileHover={{ scale: 1.2 }} transition={{ duration: 0.2 }}>
                  <Icon className="h-6 w-6" />
                  {count > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                      {count}
                    </span>
                  )}
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: isMenuOpen ? 'auto' : 0,
            opacity: isMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className={`md:hidden overflow-hidden ${
            isScrolled ? 'bg-blue-700' : 'bg-white'
          }`}
        >
          <div className="py-6 space-y-4">
            {[
              { href: '/', icon: FaHome, label: 'Home' },
              { href: '/about', icon: FaInfoCircle, label: 'About' },
              { href: '/products', icon: FaStore, label: 'Products' },
              { href: '/brands', icon: FaTags, label: 'Brands' },
              { href: '/wishlist', icon: FaHeart, label: 'Wishlist', count: wishlistCount },
              { href: '/cart', icon: FaShoppingCart, label: 'Cart', count: cartCount },
            ].map(({ href, icon: Icon, label, count }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center space-x-3 px-6 py-3 rounded-lg transition-colors ${
                  isScrolled
                    ? 'text-white hover:bg-white/10'
                    : 'text-gray-700 hover:bg-blue-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <Icon className="h-6 w-6" />
                <span className="text-lg font-medium">{label}</span>
                {count !== undefined && count > 0 && (
                  <span className="text-sm bg-red-500 text-white rounded-full px-2 py-1">
                    {count}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;