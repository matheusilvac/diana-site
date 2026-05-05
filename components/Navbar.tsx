'use client';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-2xl font-bold text-primary">DIANA</span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-primary transition-colors">Funcionalidades</a>
            <a href="#how-it-works" className="text-gray-600 hover:text-primary transition-colors">Como funciona</a>
            <a href="#benefits" className="text-gray-600 hover:text-primary transition-colors">Benefícios</a>
            <motion.a
              href="#cta"
              className="bg-primary text-white px-6 py-2.5 rounded-full font-medium hover:bg-primary-hover transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Começar agora
            </motion.a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
