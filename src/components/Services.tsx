"use client";

import { motion, Variants } from "framer-motion";
import { Sparkles, Users, HeartPulse } from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Cosmetic Dentistry",
    description: "Enhance your smile with teeth whitening, veneers, and aesthetic treatments designed to give you confidence.",
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    icon: Users,
    title: "Family Dentistry",
    description: "Comprehensive dental care for all ages. Routine checkups, cleanings, and preventative care for the whole family.",
    color: "text-accent",
    bg: "bg-accent/10"
  },
  {
    icon: HeartPulse,
    title: "Implant Dentistry",
    description: "Restore your dental function and aesthetic with state-of-the-art dental implants, flawlessly integrated.",
    color: "text-primary",
    bg: "bg-primary/10"
  }
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.6, 
      ease: [0.22, 1, 0.36, 1] 
    } 
  }
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl font-bold text-primary mb-4 font-serif"
          >
            Comprehensive Dental Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            From routine checkups to full smile makeovers, Dr. Leslie Cohen provides personalized care tailored to your unique needs.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-soft border border-gray-50 flex flex-col items-center text-center group"
            >
              <div className={`w-16 h-16 rounded-2xl ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className={`w-8 h-8 ${service.color}`} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed text-balance">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
