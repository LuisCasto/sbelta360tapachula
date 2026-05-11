import React from 'react';
import { motion } from 'motion/react';
import { AuroraBackground } from '../ui/aurora-background';
import { Button } from '../ui/Button';
import logoSbelta from '../../../assets/sbelta/logo.PNG';

export function Hero() {
  const lineReveal = {
    hidden: { y: '100%' },
    visible: (i: number) => ({
      y: '0%',
      transition: { 
        duration: 0.7, 
        ease: [0.22, 1, 0.36, 1],
        delay: i * 0.1 
      }
    })
  };

  const heroLines = [
    'Transforma',
    'tu cuerpo.',
    'Transforma',
    'tu vida.'
  ];

  return (
    <AuroraBackground className="relative">
      {/* Imagen eliminada */}

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-10 sm:pb-16 min-h-screen flex items-center">
        <div className="w-full flex flex-col gap-6 sm:gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-12 lg:items-center">
          <motion.div
            className="hidden lg:flex justify-center lg:justify-end order-1 lg:order-2"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            <img
              src={logoSbelta}
              alt="Logo de Sbelta360 Tapachula"
              className="w-[380px] h-auto"
            />
          </motion.div>

          <div className="max-w-2xl order-2 lg:order-1">
            <motion.p
              className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#F9A8D4] mb-3 sm:mb-6 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              SBELTA360 TAPACHULA · CLINICA MEDICA
            </motion.p>

            <div className="mb-5 sm:mb-6">
              <div className="overflow-hidden sm:hidden">
                <motion.h1
                  className="text-[2.1rem] font-light text-white leading-[1.12]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.7 }}
                >
                  <span className="block">Transforma tu cuerpo.</span>
                  <span className="block">Transforma tu vida.</span>
                </motion.h1>
              </div>

              <div className="hidden sm:block">
              {heroLines.map((line, i) => (
                <div key={i} className="overflow-hidden">
                  <motion.h1
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white leading-[1.05]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    custom={i}
                    variants={lineReveal}
                    initial="hidden"
                    animate="visible"
                  >
                    {line}
                  </motion.h1>
                </div>
              ))}
              </div>
            </div>

            <motion.p
              className="text-[15px] sm:text-base md:text-lg leading-relaxed text-white/70 max-w-md mb-5 sm:mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Tratamiento medico personalizado con Tirzepatida. Respaldo cientifico. Acompanamiento real.
            </motion.p>

            <motion.div
              className="flex justify-center sm:hidden mb-5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <img
                src={logoSbelta}
                alt="Logo de Sbelta360 Tapachula"
                className="w-[150px] h-auto"
              />
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-2.5 sm:gap-4 mb-6 sm:mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <Button
                variant="dark"
                onClick={() => document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Agenda tu consulta
              </Button>
              <button
                className="text-white/60 hover:text-white transition-colors px-3 sm:px-4"
                onClick={() => document.getElementById('tratamientos')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ver tratamientos →
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </AuroraBackground>
  );
}
