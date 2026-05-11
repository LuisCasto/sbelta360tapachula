import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionHeader } from '../ui/SectionHeader';
import { ChevronDown } from 'lucide-react';

interface Step {
  number: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: '01',
    title: 'Agenda tu primera consulta',
    description: 'Elige fecha y horario en línea o por WhatsApp. Sin costo inicial.'
  },
  {
    number: '02',
    title: 'Evaluación médica completa',
    description: 'Tu médico analiza tu historial, composición corporal y objetivos. Nos tomamos el tiempo necesario.'
  },
  {
    number: '03',
    title: 'Tu plan personalizado',
    description: 'Diseñamos un protocolo médico hecho para ti. Dosis de Tirzepatida, nutrición y metas claras.'
  },
  {
    number: '04',
    title: 'Acompañamiento continuo',
    description: 'No estás sola. Seguimiento semanal, ajustes y celebración de cada logro.'
  }
];

export function ComoFunciona() {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  return (
    <section className="bg-[#F7F4F2] py-24 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <SectionHeader 
          eyebrow="03 — EL PROCESO"
          title="De la consulta a tu transformación"
        />

        <div className="space-y-4">
          {steps.map((step, index) => {
            const isExpanded = expandedIndex === index;
            
            return (
              <motion.div
                key={index}
                className="relative border border-[#EDEBE8] rounded-lg overflow-hidden cursor-pointer hover:border-[#D63384] transition-colors"
                onClick={() => setExpandedIndex(isExpanded ? -1 : index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              >
                {/* Número decorativo de fondo */}
                <motion.div 
                  className="absolute right-8 top-1/2 -translate-y-1/2 text-[120px] font-light text-[#EDEBE8] pointer-events-none select-none"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  animate={{
                    opacity: isExpanded ? 1 : 0.3,
                    scale: isExpanded ? 1 : 0.8
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {step.number}
                </motion.div>

                {/* Contenido */}
                <div className="relative z-10 p-6 md:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span 
                        className="text-sm font-medium text-[#D63384]"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {step.number}
                      </span>
                      <h3 className="text-lg md:text-xl font-medium text-[#5C0D34]">
                        {step.title}
                      </h3>
                    </div>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="text-[#6B6B6B]" size={20} />
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-[#7A4455] mt-4 pl-0 md:pl-12 leading-relaxed">
                          {step.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}