import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { ManifiestoTexto } from './components/sections/ManifiestoTexto';
import { QuienesSomos } from './components/sections/QuienesSomos';
import { Servicios } from './components/sections/Servicios';
import { Marquee } from './components/sections/Marquee';
import { ComoFunciona } from './components/sections/ComoFunciona';
import { Testimonios } from './components/sections/Testimonios';
import { Credibilidad } from './components/sections/Credibilidad';
import { Localizacion } from './components/sections/Localizacion';
import { AgendarCita } from './components/sections/AgendarCita';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <ManifiestoTexto />
      <QuienesSomos />
      <Servicios />
      <Marquee />
      <ComoFunciona />
      <Testimonios />
      <Credibilidad />
      <Localizacion />
      <AgendarCita />
      <Footer />
    </div>
  );
}
