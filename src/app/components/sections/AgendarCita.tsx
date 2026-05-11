import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, MessageCircle } from 'lucide-react';

export function AgendarCita() {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    objetivo: '',
    conocio: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('¡Gracias! Un asesor te contactará pronto.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const benefits = [
    'Sin costo la primera evaluación',
    'Respuesta en menos de 24 horas',
    'Médico certificado asignado a tu caso'
  ];

  return (
    <section id="agendar" className="bg-[#5C0D34] py-24 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F9A8D4] mb-4 font-medium">
              06 — PRIMER PASO
            </p>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6 leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              ¿Eres candidata
              <br />
              para Sbelta360 Tapachula?
            </h2>

            <p className="text-base md:text-lg text-white/70 mb-8 leading-relaxed">
              Miles de mujeres ya tomaron la decisión. Un médico especialista revisará tu caso y te dirá si eres candidata para nuestro programa — sin compromiso.
            </p>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                >
                  <div className="w-5 h-5 rounded-full bg-[#F9A8D4] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-[#5C0D34]" size={14} />
                  </div>
                  <p className="text-white/90">
                    {benefit}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Formulario */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form 
              onSubmit={handleSubmit}
              className="bg-white/8 border border-white/20 rounded-2xl p-8 backdrop-blur-sm"
            >
              <div className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre completo"
                    required
                    value={formData.nombre}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/25 text-white placeholder:text-white/40 focus:border-[#F9A8D4] outline-none py-3 transition-colors"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    name="telefono"
                    placeholder="Teléfono / WhatsApp *"
                    required
                    value={formData.telefono}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/25 text-white placeholder:text-white/40 focus:border-[#F9A8D4] outline-none py-3 transition-colors"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Correo electrónico"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/25 text-white placeholder:text-white/40 focus:border-[#F9A8D4] outline-none py-3 transition-colors"
                  />
                </div>

                <div>
                  <select
                    name="objetivo"
                    value={formData.objetivo}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/25 text-white focus:border-[#F9A8D4] outline-none py-3 transition-colors appearance-none cursor-pointer"
                    style={{ colorScheme: 'dark' }}
                  >
                    <option value="" className="bg-[#5C0D34]">¿Cuál es tu objetivo?</option>
                    <option value="perder-peso" className="bg-[#5C0D34]">Perder peso</option>
                    <option value="mantener-peso" className="bg-[#5C0D34]">Mantener peso</option>
                    <option value="mejorar-salud" className="bg-[#5C0D34]">Mejorar salud general</option>
                    <option value="otro" className="bg-[#5C0D34]">Otro</option>
                  </select>
                </div>

                <div>
                  <select
                    name="conocio"
                    value={formData.conocio}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/25 text-white focus:border-[#F9A8D4] outline-none py-3 transition-colors appearance-none cursor-pointer"
                    style={{ colorScheme: 'dark' }}
                  >
                    <option value="" className="bg-[#5C0D34]">¿Cómo nos conociste?</option>
                    <option value="instagram" className="bg-[#5C0D34]">Instagram</option>
                    <option value="recomendacion" className="bg-[#5C0D34]">Recomendación</option>
                    <option value="google" className="bg-[#5C0D34]">Google</option>
                    <option value="otro" className="bg-[#5C0D34]">Otro</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D63384] hover:bg-[#9C1F5E] text-white rounded-full py-4 font-medium text-base transition-colors"
                >
                  Quiero saber si soy candidata
                </button>

                <p className="text-[11px] text-white/40 text-center">
                  Tu información es privada y confidencial. Un asesor te contactará pronto.
                </p>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/15"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-[#5C0D34] px-2 text-white/40">o</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="w-full border border-white/25 hover:border-[#25D366] text-white hover:bg-[#25D366]/10 rounded-full py-3 font-medium text-base transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle size={18} />
                  Escríbenos por WhatsApp
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
