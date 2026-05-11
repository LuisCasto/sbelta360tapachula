import React from 'react';

export function Marquee() {
  const items = [
    'Tirzepatida',
    'Médicos Certificados',
    'Resultados Reales',
    'Tapachula Chiapas',
    'Franquicia EE.UU.',
    'Transformación 360°',
    'Sin Efecto Rebote',
    'Primera Consulta'
  ];

  const fullText = items.join(' · ') + ' · ';

  return (
    <div className="bg-[#D63384] h-16 overflow-hidden flex items-center">
      <div 
        className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite] hover:[animation-play-state:paused]"
        style={{
          width: 'max-content'
        }}
      >
        {/* Duplicamos el contenido para el loop infinito */}
        <span className="text-white text-sm md:text-base uppercase font-medium tracking-[0.15em] px-4">
          {fullText}
        </span>
        <span className="text-white text-sm md:text-base uppercase font-medium tracking-[0.15em] px-4">
          {fullText}
        </span>
        <span className="text-white text-sm md:text-base uppercase font-medium tracking-[0.15em] px-4">
          {fullText}
        </span>
      </div>
    </div>
  );
}
