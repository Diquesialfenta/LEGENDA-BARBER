/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Clock, Sparkles, Scissors, Sparkle } from 'lucide-react';
import { BARBER_SERVICES } from '../data';
import { Service, ServiceType } from '../types';

interface ServicesProps {
  onOpenBooking: (serviceId: string) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceType | 'todos'>('todos');
  const [selectedService, setSelectedService] = useState<Service | null>(BARBER_SERVICES[0]);

  const categories: { id: ServiceType | 'todos'; label: string }[] = [
    { id: 'todos', label: 'Ver Todo' },
    { id: 'corte', label: 'Cortes Elite' },
    { id: 'ondulación', label: 'Ondulaciones' },
    { id: 'teñido', label: 'Teñidos VIP' },
  ];

  const filteredServices = activeCategory === 'todos'
    ? BARBER_SERVICES
    : BARBER_SERVICES.filter(s => s.category === activeCategory);

  const getTypeIcon = (category: ServiceType) => {
    switch (category) {
      case 'corte':
        return <Scissors className="w-4 h-4 text-white" />;
      case 'ondulación':
        return <Sparkle className="w-4 h-4 text-white" />;
      case 'teñido':
        return <Sparkles className="w-4 h-4 text-white" />;
    }
  };

  return (
    <section id="servicios" className="py-24 bg-[#050505] border-t border-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] text-zinc-500 font-mono tracking-[0.3em] font-semibold uppercase block mb-3">
            NUESTRO MENÚ EXCLUSIVO
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-white uppercase tracking-tight">
            Servicios de <span className="mono-text-gradient font-black">Precisión</span>
          </h2>
          <div className="w-16 h-[1px] bg-white/20 mx-auto mt-5" />
          <p className="text-xs text-zinc-500 mt-4 max-w-xl mx-auto font-sans leading-relaxed">
            Combinamos técnicas clásicas legendarias con las últimas tendencias urbanas e internacionales. Todo servicio incluye lavado relajante y asesoría de visajismo personalizada.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                const matches = cat.id === 'todos' ? BARBER_SERVICES : BARBER_SERVICES.filter(s => s.category === cat.id);
                if (matches.length > 0) {
                  setSelectedService(matches[0]);
                }
              }}
              className={`px-6 py-4.5 font-sans text-[10px] font-bold tracking-[0.3em] uppercase rounded-none transition-all duration-300 cursor-pointer border ${
                activeCategory === cat.id
                  ? 'bg-white text-black border-white shadow-xl'
                  : 'bg-neutral-900/40 hover:bg-neutral-900 text-zinc-400 hover:text-white border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Interactive Layout: Dynamic Detailed Showcase split with Category Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="premium-services-grid">
          
          {/* Left Side: Services List */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-zinc-500 font-sans text-[9px] tracking-[0.3em] uppercase font-bold mb-6 pl-1 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-white rounded-full block animate-pulse" />
              COLECCIÓN DISPONIBLE
            </h3>

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {filteredServices.map((service) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    key={service.id}
                    onClick={() => setSelectedService(service)}
                    className={`p-6 border transition-all duration-300 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-none relative luxury-corner-border ${
                      selectedService?.id === service.id
                        ? 'bg-neutral-900/80 border-white/40 shadow-xl'
                        : 'bg-neutral-950/20 hover:bg-neutral-900/30 border-white/5'
                    }`}
                  >
                    <div className="flex gap-5 items-start">
                      <div className="w-10 h-10 rounded-none bg-neutral-900 flex items-center justify-center border border-white/10 shrink-0">
                        {getTypeIcon(service.category)}
                      </div>
                      <div>
                        <h4 className="text-white font-sans font-extrabold text-sm sm:text-base uppercase tracking-[0.1em] flex items-center gap-2">
                          {service.name}
                        </h4>
                        <p className="text-xs text-zinc-400 mt-2 line-clamp-1 max-w-sm font-sans tracking-wide">
                          {service.description}
                        </p>
                        <div className="flex items-center gap-3 mt-3 text-[10px] text-zinc-500">
                          <span className="flex items-center gap-1.5 font-mono">
                            <Clock className="w-3.5 h-3.5 text-zinc-400" />
                            {service.duration}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-end justify-between sm:justify-center border-t sm:border-t-0 border-white/5 pt-4 sm:pt-0 shrink-0">
                      <span className="text-zinc-500 font-sans text-[8px] uppercase tracking-widest block mb-0.5">INVERSIÓN</span>
                      <span className="text-base sm:text-lg font-mono font-bold text-white tracking-tight">
                        S/ {service.price.toFixed(2)}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Side: High-End Feature Showcase */}
          <div className="lg:col-span-5 lg:sticky lg:top-36">
            <AnimatePresence mode="wait">
              {selectedService ? (
                <motion.div
                  key={selectedService.id}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.2 }}
                  className="bg-neutral-950/80 border border-white/5 p-6 sm:p-10 shadow-2xl relative overflow-hidden rounded-none luxury-corner-border"
                >
                  <div className="absolute top-0 right-0 py-2 px-4 bg-white text-black font-mono text-[9px] font-black tracking-[0.2em] uppercase">
                    SELECCIÓN ESPECIAL
                  </div>

                  {/* Service image overlay */}
                  <div className="w-full h-52 sm:h-56 overflow-hidden mb-8 relative">
                    <img
                      src={selectedService.image}
                      alt={selectedService.name}
                      className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000 scale-102 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
                  </div>

                  <span className="text-[9px] font-mono tracking-[0.25em] text-zinc-500 uppercase block mb-1.5">
                    {selectedService.category === 'corte' ? 'CORTE DE ALTO DISEÑO // 01' : `${selectedService.category.toUpperCase()} // VIP`}
                  </span>
                  
                  <h3 className="text-2xl sm:text-3xl font-serif font-black text-white uppercase tracking-wider mb-4">
                    {selectedService.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-8 font-sans">
                    {selectedService.description}
                  </p>

                  <div className="border-t border-b border-white/5 py-4 mb-8 flex justify-between items-center text-xs">
                    <span className="text-zinc-500 font-sans tracking-widest uppercase text-[9px]">DURACIÓN ESTIMADA</span>
                    <span className="text-white font-mono font-bold flex items-center gap-1.5 bg-neutral-900/40 px-3 py-1.5 border border-white/5">
                      <Clock className="w-3.5 h-3.5 text-white" />
                      {selectedService.duration}
                    </span>
                  </div>

                  {/* What it includes check lists */}
                  <div className="mb-10">
                    <h4 className="text-white font-sans text-[10px] tracking-[0.2em] uppercase font-bold mb-5 flex items-center gap-2">
                      <span className="w-1 h-3 bg-white block" />
                      RITUAL EXCLUSIVO INCLUIDO
                    </h4>
                    <ul className="space-y-3.5 text-xs text-zinc-400 font-sans tracking-wide">
                      {selectedService.details.map((detail, index) => (
                        <li key={index} className="flex gap-3.5 items-start">
                          <Check className="w-4 h-4 text-white shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Immediate reservation component */}
                  <div className="flex items-center gap-6 pt-6 border-t border-white/5">
                    <button
                      onClick={() => onOpenBooking(selectedService.id)}
                      className="flex-1 bg-white hover:bg-stone-200 text-black font-sans font-bold tracking-[0.2em] text-xs py-5 text-center cursor-pointer uppercase transition-colors luxury-corner-border"
                    >
                      Reservar Servicio
                    </button>
                    <div className="text-right">
                      <span className="text-[8px] text-zinc-500 block uppercase tracking-widest">Inversión</span>
                      <span className="text-xl font-mono font-bold text-white">S/ {selectedService.price}</span>
                    </div>
                  </div>

                </motion.div>
              ) : (
                <div className="bg-neutral-950/20 border border-white/5 p-12 text-center text-zinc-500 luxury-corner-border">
                  Selecciona uno de nuestros servicios para visualizar la descripción detallada.
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
