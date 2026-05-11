import React from 'react';
import { motion } from 'motion/react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  isDark?: boolean;
}

export function SectionHeader({ 
  eyebrow, 
  title, 
  subtitle, 
  align = 'left',
  isDark = false 
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const textColor = isDark ? 'text-white' : 'text-[#5C0D34]';
  const subtitleColor = isDark ? 'text-white/60' : 'text-[#7A4455]';
  
  return (
    <motion.div 
      className={`max-w-3xl mb-12 lg:mb-16 ${alignClass}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="text-[11px] uppercase tracking-[0.2em] text-[#D63384] mb-4 font-medium">
        {eyebrow}
      </p>
      <h2 className={`text-4xl md:text-5xl lg:text-6xl font-light mb-4 ${textColor}`} style={{ fontFamily: "'Cormorant Garamond', serif" }}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg ${subtitleColor} max-w-2xl`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}