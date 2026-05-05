'use client';
import { motion } from 'framer-motion';
import { MessageCircle, Globe, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <MessageCircle className="w-8 h-8 text-primary" />,
      title: "Atendimento automático via IA (WhatsApp)",
    },
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: "Agendamento online via página pública",
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Gestão interna do negócio (agenda, serviços, profissionais)",
    },
  ];

  return (
    <section id="features" className="py-20 px-6 bg-background-secondary">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            A DIANA é uma plataforma SaaS para barbearias e salões que permite:
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="mb-6">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
