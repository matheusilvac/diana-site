'use client';
import { motion } from 'framer-motion';

const PublicPage = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-3xl md:text-4xl font-bold text-foreground">
            Cada cliente ganha um site próprio para agendamento online.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PublicPage;
