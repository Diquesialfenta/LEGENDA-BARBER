/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import BookingWidget from './components/BookingWidget';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { Calendar, Phone, Sparkles, MapPin } from 'lucide-react';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [selectedBarberId, setSelectedBarberId] = useState<string | undefined>(undefined);

  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) {
      setSelectedServiceId(serviceId);
    }
    const element = document.getElementById('reservas');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToServices = () => {
    const element = document.getElementById('servicios');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#050505] text-gray-100 min-h-screen relative flex flex-col font-sans selection:bg-white selection:text-black">
      
      {/* Modern responsive sticky navigation */}
      <Header onOpenBooking={() => handleOpenBooking()} />

      {/* Main content elements */}
      <main className="flex-grow pt-[58px] md:pt-0">
        
        {/* Dynamic landing intro with layered animations */}
        <Hero 
          onOpenBooking={() => handleOpenBooking()} 
          onViewServices={handleScrollToServices} 
        />

        {/* Categories showcase: Cortes, ondulaciones, teñidos */}
        <Services onOpenBooking={handleOpenBooking} />

        {/* Interactive booking section */}
        <section id="reservas" className="py-24 bg-[#050505] border-t border-neutral-900 relative">
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Left Column: Hospitality text and vital reservation data */}
              <div className="lg:col-span-12 xl:col-span-5 space-y-8 lg:sticky lg:top-36">
                <div>
                  <span className="text-[10px] text-zinc-500 font-mono tracking-[0.3em] font-semibold uppercase block mb-3">
                    RESERVA EN TIEMPO REAL
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-serif font-black text-white uppercase tracking-tight leading-tight">
                    Reserva tu <br />
                    <span className="mono-text-gradient font-black">Turno VIP</span>
                  </h2>
                  <div className="w-16 h-[1.5px] bg-white/20 mt-4 mb-6" />
                  
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
                    Agenda tu cita exclusiva desde nuestra plataforma en menos de un minuto. Elige el servicio deseado, tu barbero de confianza y la hora ideal de tu llegada. Tu lugar estará listo y esperándote sin colas innecesarias para garantizar la mayor precisión.
                  </p>
                </div>

                {/* Micro checklist highlighting features of reserving */}
                <div className="space-y-4 font-sans">
                  <div className="flex gap-3.5 items-start">
                    <div className="w-8 h-8 rounded-none bg-neutral-900/60 border border-white/5 flex items-center justify-center shrink-0">
                      <Sparkles className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white text-xs font-sans font-bold uppercase tracking-wider">Cero Tiempos de Espera</h4>
                      <p className="text-xs text-zinc-500 mt-0.5">Llegas, te sientas y disfrutas de la experiencia de inmediato.</p>
                    </div>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <div className="w-8 h-8 rounded-none bg-neutral-900/60 border border-white/5 flex items-center justify-center shrink-0">
                      <Phone className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white text-xs font-sans font-bold uppercase tracking-wider">Soporte Directo Integrado</h4>
                      <p className="text-xs text-zinc-500 mt-0.5">Recibirás confirmación automática y contacto inmediato si deseas modificar la fecha.</p>
                    </div>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <div className="w-8 h-8 rounded-none bg-neutral-900/60 border border-white/5 flex items-center justify-center shrink-0">
                      <MapPin className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white text-xs font-sans font-bold uppercase tracking-wider">Estacionamiento</h4>
                      <p className="text-xs text-zinc-500 mt-0.5">Contamos con cochera de cortesía de libre uso para todos nuestros clientes registrados.</p>
                    </div>
                  </div>
                </div>

                {/* Fast contact channel cards */}
                <div className="p-6 border border-white/5 bg-neutral-950/80 rounded-none font-sans relative luxury-corner-border">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono tracking-[0.2em] block mb-2">
                    LÍNEA ASISTIDA TELEFÓNICA
                  </span>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-neutral-900 flex items-center justify-center border border-white/10 shrink-0">
                        <Phone className="w-3.5 h-3.5 text-white animate-pulse" />
                      </div>
                      <div>
                        <h5 className="text-[9px] text-[#999999] font-extrabold uppercase tracking-widest">Atención VIP Inmediata</h5>
                        <p className="text-sm text-white font-mono font-bold">+51 999 999 999</p>
                      </div>
                    </div>
                    <a
                      href="tel:+51999999999"
                      className="text-[9px] font-sans text-white hover:text-stone-300 underline uppercase tracking-widest font-bold"
                    >
                      Llamar ahora
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Appointment Booking Tool widget with states passed in */}
              <div className="lg:col-span-12 xl:col-span-7">
                <BookingWidget 
                  initialServiceId={selectedServiceId} 
                  initialBarberId={selectedBarberId} 
                />
              </div>

            </div>
          </div>
        </section>

        {/* Testimonials and reviews list */}
        <Reviews />

        {/* FAQ list */}
        <FAQ />

      </main>

      {/* Footer layout containing location details, map, contacts */}
      <Footer />

      {/* Permanent visual back-to-services floating button for mobiles */}
      <div className="fixed bottom-4 right-4 z-30 md:hidden">
        <a 
          href="#reservas"
          className="w-11 h-11 rounded-none bg-white text-black shadow-lg flex items-center justify-center active:scale-95 transition-transform"
          aria-label="Ir a Reservar"
        >
          <Calendar className="w-4 h-4" />
        </a>
      </div>

    </div>
  );
}
