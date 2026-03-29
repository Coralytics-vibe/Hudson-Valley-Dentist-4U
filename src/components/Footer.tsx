"use client";

// import { motion } from "framer-motion";

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2.04c-5.5 0-10 4.48-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.54-4.48-10.02-10-10.02z" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#001540] text-white/70 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-white/10">
          
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent text-primary rounded-lg flex items-center justify-center font-serif text-sm font-bold">
                D4U
              </div>
              <span className="font-serif text-white text-lg font-bold tracking-tight">
                Hudson Valley Dentist 4U
              </span>
            </div>
            <p className="max-w-xs mb-6">
              Premium dental care tailored for your smile. Cosmetic, family, and implant dentistry in Kingston, NY.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="https://www.facebook.com/p/Hudson-Valley-Dentist-4U-100070293942955/" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors"
                aria-label="Facebook Page"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#reviews" className="hover:text-accent transition-colors">Patient Reviews</a></li>
              <li><a href="https://hudsonvalleydentist4u.setmore.com/" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">Book Online</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accessibility Validation</a></li>
            </ul>
          </div>

        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {currentYear} Hudson Valley Dentist 4U. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-1">
            Carefully crafted with <span className="text-accent">&hearts;</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
