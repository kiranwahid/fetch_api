'use client';
import Link from 'next/link';
import React from 'react';
import {
  FaFacebook,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaYoutube,
} from 'react-icons/fa';
import { motion } from 'framer-motion';

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-gray-200 pt-16 pb-8 mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white">E-Store</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Your one-stop shop for premium products. Discover quality, affordability, and exceptional customer service.
            </p>
            <motion.a
              href="/products"
              whileHover={{ scale: 1.05 }}
              className="inline-block text-blue-400 font-medium hover:text-blue-300 transition-colors"
            >
              Shop Now
            </motion.a>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold text-white">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About', 'Products', 'Brands'].map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href={`/${link.toLowerCase()}`}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                  >
                    {link}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold text-white">Contact Us</h3>
            <ul className="space-y-4">
              {[
                { icon: FaPhone, text: '+92 123 456 7890' },
                { icon: FaEnvelope, text: 'support@estore.com' },
                { icon: FaMapMarkerAlt, text: 'Baldia Town, Karachi, Pakistan' },
              ].map((item, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center space-x-3"
                >
                  <item.icon className="h-5 w-5 text-blue-400" />
                  <span className="text-gray-300 hover:text-white transition-colors duration-300">
                    {item.text}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Social Media Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold text-white">Follow Us</h3>
            <div className="flex gap-3">
              {[
                { icon: FaFacebook, link: 'https://www.facebook.com' },
                { icon: FaInstagram, link: 'https://www.instagram.com' },
                { icon: FaLinkedin, link: 'https://www.linkedin.com' },
                { icon: FaGithub, link: 'https://www.github.com' },
                { icon: FaYoutube, link: 'https://www.youtube.com' },
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                  className="p-3 bg-gray-700 rounded-full hover:bg-blue-600 transition-colors duration-300"
                >
                  <item.icon className="h-6 w-6 text-white" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-gray-700 text-center text-sm text-gray-400"
        >
          <p>
            &copy; {new Date().getFullYear()} E-Store. All rights reserved.{' '}
            <Link href="/privacy" className="hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>{' '}
            |{' '}
            <Link href="/terms" className="hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;