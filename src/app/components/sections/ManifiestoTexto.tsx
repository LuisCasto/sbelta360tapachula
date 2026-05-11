import React from 'react';
import { motion } from 'motion/react';

export function ManifiestoTexto() {
  const textParts = [
    { text: 'A través de la combinación de', highlight: false },
    { text: 'medicina de precisión', highlight: true },
    { text: 'y', highlight: false },
    { text: 'acompañamiento humano real,', highlight: true },
    { text: 'desbloqueamos una nueva forma de', highlight: false },
    { text: 'perder peso — para siempre.', highlight: true },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="bg-[#F7F4F2] py-32 lg:py-48">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div 
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="text-3xl md:text-4xl lg:text-5xl font-light leading-[1.3] mb-8" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            {textParts.map((part, index) => (
              <motion.span
                key={index}
                variants={itemVariants}
                className={part.highlight ? 'text-[#5C0D34]' : 'text-[#9C6070]'}
              >
                {part.text}{' '}
              </motion.span>
            ))}
          </div>

          <motion.button 
            className="text-[#D63384] text-sm md:text-base hover:underline"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            Conoce el método →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}