import React from 'react';
import { Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#3A0820] text-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">
        {/* Columnas superiores */}
        <div className="grid md:grid-cols-3 gap-12 pb-16 border-b border-white/15">
          {/* Navegación */}
          <div>
            <h3 className="text-sm uppercase tracking-wider text-white/50 mb-4">
              Navegación
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#nosotras" className="text-white/70 hover:text-white transition-colors text-sm">
                  Nosotras
                </a>
              </li>
              <li>
                <a href="#tratamientos" className="text-white/70 hover:text-white transition-colors text-sm">
                  Tratamientos
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-white/70 hover:text-white transition-colors text-sm">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-sm uppercase tracking-wider text-white/50 mb-4">
              Contacto
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Sbelta360 Tapachula</li>
              <li>Calle Sexta Ote. 11, Los Naranjos</li>
              <li>Centro, 30700 Tapachula, Chiapas</li>
              <li className="pt-2">
                <a href="tel:+529623842442" className="hover:text-white transition-colors">
                  962 384 2442
                </a>
              </li>
              <li>
                <a href="mailto:contacto@sbelta360.mx" className="hover:text-white transition-colors">
                  contacto@sbelta360.mx
                </a>
              </li>
            </ul>
          </div>

          {/* Redes Sociales */}
          <div>
            <h3 className="text-sm uppercase tracking-wider text-white/50 mb-4">
              Síguenos
            </h3>
            <div className="flex gap-4 mb-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/15 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/15 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
            <p className="text-xs text-white/50 leading-relaxed">
              Clínica médica especializada en tratamiento del sobrepeso con Tirzepatida
            </p>
          </div>
        </div>

        {/* Nombre gigante */}
        <div className="pt-12">
          <h2 
            className="text-[clamp(48px,10vw,160px)] font-light text-white/10 leading-none mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: '-0.02em' }}
          >
            Sbelta360 Tapachula
          </h2>
          <p className="text-[11px] text-white/40">
            © 2026 Sbelta360 Tapachula. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
