'use client';
import { motion } from 'framer-motion';

const ValueProposition = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Sistema que captura cliente em qualquer canal e transforma em agendamento.
          </h2>
          <p className="text-xl text-foreground-secondary">
            Plataforma que converte clientes em agendamento automaticamente
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ValueProposition;
