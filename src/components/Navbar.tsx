"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center font-serif text-xl font-bold overflow-hidden relative">
              <Image 
                src="/logo.png" 
                alt="D4U Logo" 
                fill 
                className="object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className="relative z-10">D4U</span>
            </div>
            <span className="font-serif text-primary text-xl font-bold hidden sm:block tracking-tight">
              Hudson Valley Dentist 4U
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-600 hover:text-primary transition-colors font-medium">Services</a>
            <a href="#about" className="text-gray-600 hover:text-primary transition-colors font-medium">About</a>
            <a href="#reviews" className="text-gray-600 hover:text-primary transition-colors font-medium">Reviews</a>
            <a href="#contact" className="text-gray-600 hover:text-primary transition-colors font-medium">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 text-sm text-secondary font-medium mr-4">
              <Phone className="w-4 h-4" />
              <span>(845) 331-4422</span>
            </div>
            <motion.a 
              href="https://hudsonvalleydentist4u.setmore.com/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-secondary transition-colors duration-300 shadow-soft"
            >
              Book Now
            </motion.a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
