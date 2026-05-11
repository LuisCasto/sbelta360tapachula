import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import foto1 from '../../../assets/sbelta/1.png';
import foto2 from '../../../assets/sbelta/2.png';
import foto3 from '../../../assets/sbelta/3.png';
import foto4 from '../../../assets/sbelta/4.png';
import foto5 from '../../../assets/sbelta/5.png';
import fotoD5Mvp from '../../../assets/sbelta/sbelta d5 mvp.png';

const galleryPhotos = [
  foto1,
  foto2,
  foto3,
  foto4,
  foto5,
  fotoD5Mvp
];

export function Testimonios() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryPhotos.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryPhotos.length) % galleryPhotos.length);
  };

  return (
    <section id="resultados" className="bg-[#5C0D34] py-24 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#F9A8D4] mb-4 font-medium">
            04 — GALERIA
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Galeria de imagenes
          </h2>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl overflow-hidden border border-white/15 bg-black/20"
            >
              <img
                src={galleryPhotos[currentIndex]}
                alt={`Galeria Sbelta360 ${currentIndex + 1}`}
                className="w-full h-[360px] md:h-[520px] object-contain bg-black/25"
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <p className="text-white/60 text-sm">
              Foto {currentIndex + 1} de {galleryPhotos.length}
            </p>
            <div className="flex gap-4">
            <button
              onClick={prev}
              className="border border-white/30 rounded-full p-3 text-white hover:bg-white/15 transition-colors"
              aria-label="Foto anterior"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="border border-white/30 rounded-full p-3 text-white hover:bg-white/15 transition-colors"
              aria-label="Siguiente foto"
            >
              <ChevronRight size={20} />
            </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
