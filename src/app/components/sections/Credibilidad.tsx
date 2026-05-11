import React from 'react';
import { motion } from 'motion/react';
import { useCountUp } from '../../../hooks/useCountUp';
import { Shield, Award, Globe } from 'lucide-react';

interface StatProps {
  value: string | number;
  label: string;
  prefix?: string;
  shouldCount?: boolean;
}

function StatCounter({ value, label, prefix = '', shouldCount = false }: StatProps) {
  const [isInView, setIsInView] = React.useState(false);
  const numericValue = typeof value === 'number' ? value : parseInt(value);
  const count = useCountUp(numericValue, 1500, isInView && shouldCount);
  
  return (
    <motion.div 
      className="text-center border-r border-[#EDEBE8] last:border-r-0 px-6 md:px-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onViewportEnter={() => setIsInView(true)}
      transition={{ duration: 0.6 }}
    >
      <div className="text-5xl md:text-6xl font-light mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
        {prefix}{shouldCount ? count : value}
      </div>
      <div className="text-xs md:text-sm text-[#7A4455] uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  );
}

export function Credibilidad() {
  return (
    <section className="bg-[#F7F4F2] py-24 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 mb-20">
          <StatCounter value={500} label="Pacientes tratadas" prefix="+" shouldCount />
          <StatCounter value="89%" label="Alcanzan su meta" />
          <StatCounter value="FDA" label="Medicamento aprobado" />
          <StatCounter value="EE.UU." label="Franquicia certificada" />
        </div>

        {/* Badges */}
        <motion.div 
          className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-16 h-16 rounded-full border-2 border-[#D63384] flex items-center justify-center">
              <Shield className="text-[#D63384]" size={28} />
            </div>
            <h3 className="font-medium text-[#5C0D34]">Médicos Certificados</h3>
            <p className="text-sm text-[#7A4455]">
              Especialistas en obesología con certificación internacional
            </p>
          </div>

          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-16 h-16 rounded-full border-2 border-[#D63384] flex items-center justify-center">
              <Award className="text-[#D63384]" size={28} />
            </div>
            <h3 className="font-medium text-[#5C0D34]">FDA Approved</h3>
            <p className="text-sm text-[#7A4455]">
              Tecnología y medicamentos aprobados por la FDA
            </p>
          </div>

          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-16 h-16 rounded-full border-2 border-[#D63384] flex items-center justify-center">
              <Globe className="text-[#D63384]" size={28} />
            </div>
            <h3 className="font-medium text-[#5C0D34]">Franquicia Internacional</h3>
            <p className="text-sm text-[#7A4455]">
              Respaldo de franquicia con base en Estados Unidos
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}