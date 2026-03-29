"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Charles Catarelli",
    role: "New Patient",
    content: "I'm a new patient of Dr. Cohen. I've been to her twice in a month and a half. She is very nice and has a great personality. She explained everything in detail like no other dentist ever did. Thank you Dr. Cohen for making me feel so comfortable."
  },
  {
    name: "Laura Krom",
    role: "Patient",
    content: "Dr. Cohen is a great dentist! I have had major dental work done and she did it perfectly. Thank you!"
  },
  {
    name: "Piyush Patel",
    role: "Patient",
    content: "See One of the best of the best. Highly recommended for any dental work."
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-background border-y border-gray-100 relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-primary mb-4 font-serif"
            >
              Loved by our Patients
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-600 text-lg"
            >
              Read what our patients have to say about their experience at Hudson Valley Dentist 4U.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <div className="flex text-accent">
              {[...Array(5)].map((_, i) => <Star key={i} className="fill-current w-6 h-6" />)}
            </div>
            <span className="font-bold text-gray-800 text-lg ml-2">4.9/5 Rating</span>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white p-8 rounded-2xl shadow-elevate flex flex-col h-full"
            >
              <div className="flex text-accent mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="fill-current w-5 h-5" />)}
              </div>
              <p className="text-gray-700 leading-relaxed italic mb-8 grow">
                &quot;{review.content}&quot;
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-primary">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{review.name}</h4>
                  <p className="text-sm text-gray-500">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
