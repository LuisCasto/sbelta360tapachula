import React, { useState } from 'react';
import { useScrolled } from '../../../hooks/useScrolled';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const scrolled = useScrolled(50);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const links = [
    { name: 'Nosotras', href: '#nosotras' },
    { name: 'Tratamientos', href: '#tratamientos' },
    { name: 'Contacto', href: '#contacto' },
  ];
  
  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-[#5C0D34]/95 backdrop-blur-md' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 h-12 sm:h-14 flex items-center justify-between">
          {/* Logo */}
          <div className="font-light text-base sm:text-xl tracking-wide text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            <span className="sm:hidden">Sbelta360</span>
            <span className="hidden sm:inline">Sbelta360 Tapachula</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white text-[13px] tracking-wide opacity-60 hover:opacity-100 transition-opacity"
              >
                {link.name}
              </a>
            ))}
          </div>
          
          {/* CTA Button */}
          <button 
            className="hidden md:block border border-white rounded-full px-4 py-1.5 text-sm text-white hover:bg-[#D63384] hover:border-[#D63384] transition-all duration-300"
            onClick={() => document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Agendar cita
          </button>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
      
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#5C0D34] z-40 md:hidden flex flex-col items-center justify-center">
          <div className="flex flex-col gap-8 text-center">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white text-2xl font-light"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button 
              className="border border-white rounded-full px-8 py-3 text-white text-lg hover:bg-[#D63384] hover:border-[#D63384] transition-all duration-300 mt-8"
              onClick={() => {
                setMobileMenuOpen(false);
                document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Agendar cita
            </button>
          </div>
        </div>
      )}
    </>
  );
}
