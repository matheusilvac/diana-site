'use client';
import { motion } from 'framer-motion';
import { MessageSquare, Zap, Calendar, CheckCircle2 } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      title: "Cliente entra em contato",
      icon: <MessageSquare className="w-8 h-8 text-primary" />,
    },
    {
      number: 2,
      title: "A DIANA responde automaticamente",
      icon: <Zap className="w-8 h-8 text-primary" />,
    },
    {
      number: 3,
      title: "Sugere horários disponíveis",
      icon: <Calendar className="w-8 h-8 text-primary" />,
    },
    {
      number: 4,
      title: "Agenda o cliente",
      icon: <CheckCircle2 className="w-8 h-8 text-primary" />,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-6 bg-background-secondary">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Como funciona
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-primary font-bold text-xl">{step.number}</span>
              </div>
              <div className="mb-4 flex justify-center">{step.icon}</div>
              <h3 className="text-lg font-semibold text-foreground">
                {step.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
