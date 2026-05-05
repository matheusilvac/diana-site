'use client';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
            PARE DE PERDER CLIENTES NO WHATSAPP
          </h1>
          <p className="text-xl md:text-2xl text-foreground-secondary mb-4 max-w-3xl mx-auto">
            A DIANA responde, agenda e organiza tudo pra você — automaticamente.
          </p>
          <p className="text-lg text-foreground-secondary mb-10 max-w-2xl mx-auto">
            Tenha sua agenda cheia sem precisar ficar respondendo mensagem o dia inteiro.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#cta"
            className="bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center gap-2 hover:bg-primary-hover transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Começar agora <ArrowRight className="w-5 h-5" />
          </motion.a>
          
          <motion.a
            href="#how-it-works"
            className="text-foreground px-8 py-4 rounded-full text-lg font-semibold flex items-center gap-2 hover:text-primary transition-colors border border-gray-200 hover:border-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <PlayCircle className="w-5 h-5" /> Ver como funciona
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
