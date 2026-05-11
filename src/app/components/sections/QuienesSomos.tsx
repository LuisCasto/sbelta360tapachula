import React from 'react';
import { motion } from 'motion/react';
import equipoClinica from '../../../assets/sbelta/sbeltadentro.jpeg';

export function QuienesSomos() {
  const items = [
    'Médicos certificados en obesología',
    'Tirzepatida — el medicamento más efectivo aprobado hoy',
    'Franquicia con respaldo internacional EE.UU.',
    'Seguimiento continuo, no solo prescripción'
  ];

  return (
    <section id="nosotras" className="bg-[#5C0D34]">
      <div className="max-w-[1400px] mx-auto grid md:grid-cols-2">
        {/* Imagen */}
        <motion.div 
          className="relative h-[400px] md:h-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src={equipoClinica}
            alt="Equipo médico"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Texto */}
        <motion.div 
          className="p-12 lg:p-24 flex flex-col justify-center"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#F9A8D4] mb-4 font-medium">
            01 — QUIÉNES SOMOS
          </p>
          
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Más que una clínica.
            <br />
            Un sistema probado.
          </h2>

          <p className="text-base md:text-lg text-white/70 mb-8 leading-relaxed">
            Somos parte de una franquicia médica con base en Estados Unidos, operando en México con estándares internacionales. Nuestros médicos están certificados y especializados en el tratamiento del sobrepeso con las herramientas más avanzadas disponibles hoy.
          </p>

          <div className="space-y-4 mb-8">
            {items.map((item, index) => (
              <motion.div 
                key={index}
                className="flex gap-3 border-l-2 border-[#F9A8D4] pl-4 py-2"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              >
                <p className="text-white/90 text-sm md:text-base">{item}</p>
              </motion.div>
            ))}
          </div>

          <button className="text-white/50 hover:text-white transition-colors text-sm md:text-base">
            Conoce al equipo →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
