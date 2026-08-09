import { useState } from 'react';
import Navbar from '../components/Navbar'; 
import Footer from '../components/Footer';
import Tabs from '../components/Tabs';
import Contact from '../components/Contact'; 
import Carousel from '../components/Carousel';

export default function Home({ onLogout }) {
  // Elevamos el estado aquí para compartirlo entre Navbar y Tabs
  const [activeTab, setActiveTab] = useState('whoAmI');

  return (
    <div className="min-h-screen pt-20">
      {/* Le pasamos la función onLogout al Navbar */}
      <Navbar setActiveTab={setActiveTab} onLogout={onLogout} />

      <main className="max-w-7xl mx-auto px-6 py-10 flex-grow space-y-32">
        <section id="sobre-mi" className="scroll-mt-28">
          <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
        </section>

        <section id="proyectos" className="scroll-mt-28">
          <Carousel />
        </section>

        <section id="contacto" className="scroll-mt-28">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}