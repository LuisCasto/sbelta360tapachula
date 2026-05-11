import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Localizacion() {
  const contactItems = [
    {
      icon: MapPin,
      label: 'Dirección',
      value: 'Calle Sexta Ote. 11, Los Naranjos, Centro, 30700 Tapachula de Cordova y Ordonez, Chis., Mexico'
    },
    {
      icon: Phone,
      label: 'Teléfono / WhatsApp',
      value: '962 384 2442'
    },
    {
      icon: Mail,
      label: 'Correo',
      value: 'contacto@sbelta360.mx'
    },
    {
      icon: Clock,
      label: 'Horarios',
      value: 'Lun–Vie: 9:00–19:00 · Sáb: 9:00–14:00'
    }
  ];

  return (
    <section id="contacto" className="bg-[#F7F4F2] py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Información */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#D63384] mb-4 font-medium">
              05 — ENCUÉNTRANOS
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-[#5C0D34] mb-8" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Estamos en Tapachula, Chiapas
            </h2>

            <div className="space-y-0 mb-8">
              {contactItems.map((item, index) => (
                <motion.div
                  key={index}
                  className="border-t border-[#EDEBE8] py-4"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <div className="flex gap-3">
                    <item.icon className="text-[#D63384] flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#999999] mb-1">
                        {item.label}
                      </p>
                      <p className="text-base text-[#5C0D34]">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://share.google/wtsuzTpHOu847R0Db"
                target="_blank"
                rel="noreferrer"
                className="border border-[#D63384] rounded-full px-6 py-3 text-[#D63384] hover:bg-[#D63384] hover:text-white transition-all duration-300"
              >
                Abrir en Google Maps
              </a>
              <a
                href="https://wa.me/529623842442"
                target="_blank"
                rel="noreferrer"
                className="border border-[#D63384] bg-[#D63384] text-white rounded-full px-6 py-3 hover:bg-[#9C1F5E] hover:border-[#9C1F5E] transition-all duration-300 flex items-center gap-2"
              >
                <Phone size={16} />
                Escribir por WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Mapa */}
          <motion.div
            className="h-[400px] md:h-full min-h-[400px] rounded-lg overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <iframe
              src="https://maps.google.com/maps?q=Calle%20Sexta%20Ote.%2011%2C%20Los%20Naranjos%2C%20Centro%2C%2030700%20Tapachula%20de%20Cordova%20y%20Ordonez%2C%20Chis.%2C%20Mexico&z=17&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(30%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Sbelta360 Tapachula"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
