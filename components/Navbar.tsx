
import React from 'react';

const Navbar: React.FC = () => {
  const whatsappLink = "https://wa.me/593985801963?text=Hola,%20quiero%20consultar%20disponibilidad%20de%20inflables%20de%20Inflajuegos%20Flash%20para%20un%20evento%20en%20Loja.";

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="bg-orange-500 p-2 rounded-lg shadow-lg shadow-orange-200">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">
              Inflajuegos<span className="text-orange-500">Flash</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-orange-500 transition-colors">Inicio</button>
            <button onClick={() => scrollToSection('inflables')} className="hover:text-orange-500 transition-colors">Servicios</button>
            <button onClick={() => scrollToSection('galeria')} className="hover:text-orange-500 transition-colors">Galería</button>
            <button onClick={() => scrollToSection('combos')} className="hover:text-orange-500 transition-colors">Combos</button>
            <button onClick={() => scrollToSection('como-reservar')} className="hover:text-orange-500 transition-colors">Cómo Reservar</button>
            <button onClick={() => scrollToSection('contacto')} className="hover:text-orange-500 transition-colors">Contacto</button>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-orange-200 transition-all hover:-translate-y-0.5"
            >
              Reservar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
