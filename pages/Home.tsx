import React from 'react';
import { Product } from '../types';

interface HomeProps {
  products: Product[];
}

const Home: React.FC<HomeProps> = ({ products }) => {
  const whatsappLink = "https://wa.me/593985801963?text=Hola,%20quiero%20consultar%20disponibilidad%20de%20inflables%20de%20Inflajuegos%20Flash%20para%20un%20evento%20en%20Loja.";

  return (
    <div className="space-y-0">
      {/* Hero Section - CORREGIDO CON imagenfondo.png */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/70 to-transparent z-10"></div>
          <img 
            src="/images/imagenfondo.png" 
            className="w-full h-full object-cover opacity-80"
            alt="Inflajuegos Flash Hero"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 backdrop-blur-md">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
              </span>
              <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">Servicio Local en Loja, Ecuador</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] drop-shadow-2xl">
              DIVERSIÓN <br />
              <span className="text-orange-500">INSTANTÁNEA</span>
            </h1>
            
            <p className="text-xl text-slate-100 leading-relaxed max-w-xl font-medium drop-shadow-md">
              Alquiler de inflables, esferas choconas y carros eléctricos para eventos infantiles en Loja. ¡Diversión garantizada!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-5 bg-orange-500 text-white font-bold rounded-2xl hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/40 flex items-center justify-center gap-3 group transform hover:scale-105"
              >
                Consultar disponibilidad
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <button 
                onClick={() => document.getElementById('inflables')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-5 bg-white/10 backdrop-blur-md text-white font-bold rounded-2xl hover:bg-white/20 transition-all border border-white/10"
              >
                Ver Equipos
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-8">
            <div className="text-center space-y-1">
              <p className="text-4xl font-black text-slate-900">1</p>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Inflable</p>
            </div>
            <div className="text-center space-y-1">
              <p className="text-4xl font-black text-slate-900">6</p>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Bolas</p>
            </div>
            <div className="text-center space-y-1">
              <p className="text-4xl font-black text-slate-900">4</p>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Carros</p>
            </div>
          </div>
        </div>
      </section>

      {/* Inflatables Section */}
      <section id="inflables" className="py-24 bg-slate-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="space-y-4">
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter">NUESTROS <span className="text-orange-500">EQUIPOS</span></h2>
              <p className="text-slate-500 max-w-xl">Equipos exclusivos y en perfecto estado para tu total tranquilidad.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 p-6 space-y-6 flex flex-col transition-all hover:shadow-2xl hover:shadow-slate-200 hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden rounded-3xl">
                <img src="/images/inblableia1.png" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Castillo Inflable" />
              </div>
              <div className="flex-1 space-y-3">
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Castillo Inflable</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Un diseño increíble con colores vibrantes, ideal para que los niños salten y se diviertan con total seguridad.</p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Desde</span>
                  <span className="text-2xl font-black text-orange-500">$70<span className="text-xs text-slate-400 font-medium">/h</span></span>
                </div>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-orange-500 transition-all shadow-lg">Consultar</a>
              </div>
            </div>

            <div className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 p-6 space-y-6 flex flex-col transition-all hover:shadow-2xl hover:shadow-slate-200 hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden rounded-3xl">
                <img src="/images/bolasia1.png" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Bolas Choconas" />
              </div>
              <div className="flex-1 space-y-3">
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Bolas Choconas</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Set de 6 esferas gigantes para chocar y rodar con total seguridad. ¡La máxima emoción del choque!</p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Desde</span>
                  <span className="text-2xl font-black text-orange-500">$60<span className="text-xs text-slate-400 font-medium">/h</span></span>
                </div>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-orange-500 transition-all shadow-lg">Consultar</a>
              </div>
            </div>

            <div className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 p-6 space-y-6 flex flex-col transition-all hover:shadow-2xl hover:shadow-slate-200 hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden rounded-3xl">
                <img src="/images/carrorojo.png" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Carros Eléctricos" />
              </div>
              <div className="flex-1 space-y-3">
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Carros Eléctricos</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Modelos surtidos de alta gama con control remoto. Diversión sobre ruedas para los pequeños pilotos.</p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Desde</span>
                  <span className="text-2xl font-black text-orange-500">$50<span className="text-xs text-slate-400 font-medium">/h</span></span>
                </div>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-orange-500 transition-all shadow-lg">Consultar</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galería Exclusiva */}
      <section id="galeria" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter">GALERÍA <span className="text-orange-500">EXCLUSIVA</span></h2>
            <p className="text-slate-500 max-w-xl mx-auto">Explora la calidad profesional de nuestros equipos para eventos en Loja.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="aspect-square rounded-3xl overflow-hidden bg-slate-100 relative group border border-slate-50">
              <img src="/images/inflableia2.png" className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="Pro 1" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden bg-slate-100 relative group border border-slate-50">
              <img src="/images/bolasia2.png" className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="Pro 2" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden bg-slate-100 relative group border border-slate-50">
              <img src="/images/bolasia3.png" className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="Pro 3" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden bg-slate-100 relative group border border-slate-50">
              <img src="/images/carrosia2.png" className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="Pro 4" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden bg-slate-100 relative group border border-slate-50">
              <img src="/images/carrosia3.png" className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="Pro 5" />
            </div>
          </div>
        </div>
      </section>

      {/* Optimized Combos Section */}
      <section id="combos" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter">NUESTROS <span className="text-orange-500">COMBOS</span></h2>
            <p className="text-slate-500 max-w-xl mx-auto">Ahorra y multiplica la diversión con nuestros paquetes especiales.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {/* Combo Esencial */}
            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm flex flex-col space-y-8">
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-slate-900">Combo Esencial</h3>
                <p className="text-slate-500 text-sm">Inflable + Bolas</p>
              </div>
              <div className="flex-1 space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    1 Castillo Inflable
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    6 Bolas Choconas
                  </li>
                </ul>
              </div>
              <div className="space-y-6">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Desde</span>
                  <span className="text-4xl font-black text-slate-900">$120<span className="text-sm text-slate-400 font-medium">/h</span></span>
                </div>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-orange-500 transition-all">Reservar por WhatsApp</a>
              </div>
            </div>

            {/* Combo Full Experiencia */}
            <div className="bg-slate-900 rounded-[3rem] p-10 border-4 border-orange-500 shadow-2xl relative overflow-hidden flex flex-col space-y-8 transform md:-translate-y-4">
              <div className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-bl-3xl">Recomendado</div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black text-white">Full Experiencia</h3>
                <p className="text-orange-500 text-sm font-bold">Inflable + Bolas + Carros</p>
              </div>
              <div className="flex-1 space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-slate-300">
                    <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    1 Castillo Inflable
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-300">
                    <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    6 Bolas Choconas
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-300">
                    <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    4 Carros Eléctricos
                  </li>
                </ul>
              </div>
              <div className="space-y-6">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Desde</span>
                  <span className="text-5xl font-black text-white">$150<span className="text-sm text-slate-500 font-medium">/h</span></span>
                </div>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-5 bg-orange-500 text-white font-black rounded-2xl hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20">Reservar por WhatsApp</a>
              </div>
            </div>

            {/* Combo Diversión Total */}
            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm flex flex-col space-y-8">
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-slate-900">Diversión Total</h3>
                <p className="text-slate-500 text-sm">Inflable + Carros</p>
              </div>
              <div className="flex-1 space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    1 Castillo Inflable
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    4 Carros Eléctricos
                  </li>
                </ul>
              </div>
              <div className="space-y-6">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Desde</span>
                  <span className="text-4xl font-black text-slate-900">$110<span className="text-sm text-slate-400 font-medium">/h</span></span>
                </div>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-orange-500 transition-all">Reservar por WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">PREGUNTAS <span className="text-orange-500">FRECUENTES</span></h2>
          </div>
          
          <div className="space-y-6">
            {[
              { q: '¿Con cuánta anticipación debo reservar?', a: 'Recomendamos al menos 1 semana de anticipación, especialmente para fines de semana.' },
              { q: '¿Qué incluye el precio?', a: 'El precio incluye el alquiler por hora, transporte en Loja y montaje profesional.' },
              { q: '¿Cómo se realiza el pago?', a: 'Solicitamos un anticipo del 50% para reservar la fecha y el saldo restante al momento del montaje.' },
              { q: '¿Qué pasa si llueve?', a: 'Podemos reprogramar tu evento sin costo adicional sujeto a disponibilidad.' }
            ].map((faq, idx) => (
              <div key={idx} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 space-y-3">
                <h4 className="font-bold text-slate-900 text-lg">{faq.q}</h4>
                <p className="text-slate-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;