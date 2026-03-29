"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CalendarCheck, ShieldCheck, Smile } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm">
              Dr. Leslie Cohen &bull; Kingston, NY
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-primary mb-6 leading-tight tracking-tight text-balance">
              Premium Dental Care <br/>
              <span className="text-secondary italic font-serif">Just For You.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed text-balance">
              Experience modern cosmetic, family, and implant dentistry in a professional and welcoming environment. We craft the perfect smile you deserve.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a 
                href="https://hudsonvalleydentist4u.setmore.com/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg text-center hover:bg-secondary transition-colors duration-300 shadow-elevate flex items-center justify-center gap-2"
              >
                <CalendarCheck className="w-5 h-5" />
                Schedule Appointment
              </motion.a>
              <motion.a 
                href="#services"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary border-2 border-primary/10 px-8 py-4 rounded-xl font-semibold text-lg text-center hover:border-primary/30 transition-colors duration-300 flex items-center justify-center"
              >
                Explore Services
              </motion.a>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Smile className="text-accent w-6 h-6" />
                <span className="text-sm font-medium text-gray-600">Cosmetic Experts</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-accent w-6 h-6" />
                <span className="text-sm font-medium text-gray-600">Top Rated Care</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[500px] lg:h-[650px] w-full rounded-[2rem] overflow-hidden shadow-elevate"
          >
            <Image 
              src="/images/hero-office.jpg" 
              alt="Premium Dental Office" 
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
            
            {/* Floating review card */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-elevate"
            >
              <div className="flex items-center gap-1 text-accent mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm font-medium text-gray-800 italic">
                &quot;She explained everything in detail like no other dentist ever did. Thank you Dr. Cohen for making me feel so comfortable.&quot;
              </p>
              <p className="text-xs font-bold text-gray-500 mt-2">&mdash; Charles Catarelli, New Patient</p>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
