'use client';
import { motion } from 'framer-motion';
import { Clock, Users, Calendar, Zap } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "Nunca perca cliente por demora",
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Atendimento automático 24h",
    },
    {
      icon: <Calendar className="w-8 h-8 text-primary" />,
      title: "Agenda sempre organizada",
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Mais clientes, menos esforço",
    },
  ];

  return (
    <section id="benefits" className="py-20 px-6 bg-background-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-semibold text-foreground">
                {benefit.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
