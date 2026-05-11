import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SectionHeader } from '../ui/SectionHeader';

interface Service {
  index: string;
  name: string;
  description: string;
  tag: string;
}

const services: Service[] = [
  {
    index: '01',
    name: 'Tirzepatida',
    description: 'Medicamento inyectable de nueva generación que regula el apetito y mejora el metabolismo. El más efectivo disponible hoy.',
    tag: 'Más efectivo'
  },
  {
    index: '02',
    name: 'Consulta Médica Inicial',
    description: 'Evaluación completa: historial, composición corporal, análisis de laboratorio y plan personalizado.',
    tag: 'Primer paso'
  },
  {
    index: '03',
    name: 'Seguimiento Integral',
    description: 'Ajuste de dosis, control de avances, soporte nutricional y psicológico durante todo el proceso.',
    tag: 'Incluido'
  },
  {
    index: '04',
    name: 'Plan de Estilo de Vida',
    description: 'Nutrición, hábitos y bienestar: el complemento que hace que los resultados sean permanentes.',
    tag: '360°'
  }
];

export function Servicios() {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  return (
    <section id="tratamientos" className="bg-[#F7F4F2] py-24 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <SectionHeader 
          eyebrow="02 — TRATAMIENTOS"
          title="Soluciones médicas para cada etapa"
        />

        <div className="space-y-0">
          {services.map((service, index) => (
            <motion.div
              key={service.index}
              className={`grid grid-cols-[60px_1fr_auto] md:grid-cols-[80px_1fr_auto] gap-4 md:gap-8 py-6 md:py-8 border-t border-[#EDEBE8] transition-all duration-300 cursor-pointer ${
                hoveredIndex === service.index ? 'bg-[#FDF0F5]' : ''
              }`}
              onMouseEnter={() => setHoveredIndex(service.index)}
              onMouseLeave={() => setHoveredIndex(null)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
            >
              {/* Index */}
              <div 
                className={`text-xs md:text-sm font-medium transition-colors ${
                  hoveredIndex === service.index ? 'text-[#D63384]' : 'text-[#999999]'
                }`}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {service.index}
              </div>

              {/* Content */}
              <div>
                <h3 className="text-lg md:text-xl font-medium text-[#5C0D34] mb-2">
                  {service.name}
                </h3>
                <p className="text-sm md:text-base text-[#7A4455] leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Tag */}
              <div className="flex items-start">
                <span className="border border-[#E8D0DA] rounded-full px-3 py-1 text-xs text-[#9C6070] whitespace-nowrap">
                  {service.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p 
          className="text-xs md:text-sm text-[#9C6070] mt-8 max-w-3xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Todos los tratamientos son supervisados por médicos certificados. Los resultados varían según cada candidata.
        </motion.p>
      </div>
    </section>
  );
}