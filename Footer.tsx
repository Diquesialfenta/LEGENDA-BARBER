/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShieldCheck, Flame, Scissors, ArrowDown } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onViewServices: () => void;
}

export default function Hero({ onOpenBooking, onViewServices }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-[#050505] overflow-hidden pt-20"
    >
      {/* Background Cinematic image + heavy premium dark overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1920"
          alt="Legend Original Background"
          className="w-full h-full object-cover object-center opacity-20 scale-102 select-none"
          referrerPolicy="no-referrer"
        />
        {/* Gradients to block edges, make text readable, and create a luxury mood */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/85 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
        
        {/* Subtle decorative glowing lights (ambient feel) in pure white/silver */}
        <div className="absolute top-1/4 left-1/4 w-[30vw] h-[30vw] rounded-full bg-white/3 blur-[120px]" />
      </div>

      {/* Main Hero Content Area */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8 md:pt-16 pb-12">
        
        {/* Top Badges / Highlighting Brand Pre-Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-neutral-900/60 border border-white/10 rounded-none mb-8 backdrop-blur-sm"
        >
          <Flame className="w-3.5 h-3.5 text-white animate-pulse" />
          <span className="text-[10px] text-zinc-400 font-mono tracking-[0.3em] font-medium uppercase">
            SÓLO PARA VERDADEROS CABALLEROS
          </span>
        </motion.div>

        {/* Brand Slogan 1: Creamos leyendas no solo cortes */}
        <div className="overflow-hidden mb-4 select-none">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-[5.5rem] lg:text-[7.5rem] font-serif font-black tracking-tighter text-white uppercase leading-[0.85]"
          >
            Creamos <span className="mono-text-gradient font-black block my-1">Leyendas</span>
            <span className="block text-[11px] sm:text-sm tracking-[0.45em] text-neutral-400 mt-4 font-mono font-light">
              N O   S O L O   C O R T E S
            </span>
          </motion.h1>
        </div>

        {/* Brand Slogan 2: estilo, precisión y actitud */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-[9px] sm:text-[10px] font-mono text-zinc-500 tracking-[0.4em] font-light max-w-3xl mx-auto mb-12 uppercase flex items-center justify-center gap-4 flex-wrap"
        >
          <span>ESTILO SUPREMO</span>
          <span className="text-neutral-800">|</span>
          <span>PRECISIÓN SUIZA</span>
          <span className="text-neutral-800">|</span>
          <span>ACTITUD LEGENDARIA</span>
        </motion.p>

        {/* Center decorative graphic divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="w-48 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mx-auto mb-12 relative"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 bg-[#050505] text-white">
            <Scissors className="w-3 h-3 rotate-90" />
          </div>
        </motion.div>

        {/* Supporting statement & Quote: Las leyendas nunca mueren */}
        <motion.blockquote
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-xl mx-auto mb-16 text-center"
        >
          <p className="text-2xl sm:text-4xl font-serif text-white tracking-widest font-semibold uppercase leading-tight">
            "Las leyendas nunca mueren"
          </p>
          <cite className="block text-[8px] text-zinc-500 font-mono tracking-[0.3em] uppercase mt-3.5 not-italic">
            — Filosofía Legend's Barbería VIP
          </cite>
        </motion.blockquote>

        {/* Call to action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center max-w-xl mx-auto"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenBooking}
            className="w-full bg-white text-black font-sans font-bold text-xs px-10 py-5 tracking-[0.3em] rounded-none hover:bg-stone-200 transition-all cursor-pointer uppercase luxury-corner-border flex items-center justify-center gap-2 shadow-2xl"
          >
            RESERVAR TURNO VIP
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.03, backgroundColor: 'rgba(255,255,255,0.04)' }}
            whileTap={{ scale: 0.98 }}
            onClick={onViewServices}
            className="w-full bg-transparent border border-white/10 text-white font-sans font-bold text-xs px-10 py-5 tracking-[0.3em] rounded-none hover:border-white transition-all cursor-pointer uppercase btn-editorial"
          >
            SERVICIOS ÉLITE
          </motion.button>
        </motion.div>

        {/* Values checklist footer area */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-32 border-t border-white/5 pt-12 text-left"
        >
          <div className="flex flex-col p-6 bg-neutral-900/10 border border-white/5 relative luxury-corner-border hover:bg-neutral-950/40 transition-colors duration-400">
            <div className="w-10 h-10 rounded-none bg-neutral-900/60 border border-white/10 flex items-center justify-center shrink-0 mb-5 text-white">
              <ShieldCheck className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className="text-white font-serif text-[11px] font-bold uppercase tracking-[0.25em] mb-2.5">01 // PRECISIÓN SUPREMA</h4>
              <p className="text-xs text-zinc-500 leading-relaxed font-sans">Cada trazo es esculpido quirúrgicamente, diseñado individualmente para tu estructura craneal y visajismo.</p>
            </div>
          </div>
          
          <div className="flex flex-col p-6 bg-neutral-900/10 border border-white/5 relative luxury-corner-border hover:bg-neutral-950/40 transition-colors duration-400">
            <div className="w-10 h-10 rounded-none bg-neutral-900/60 border border-white/10 flex items-center justify-center shrink-0 mb-5 text-white">
              <Flame className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className="text-white font-serif text-[11px] font-bold uppercase tracking-[0.25em] mb-2.5">02 // COCHERA & CORTESÍA</h4>
              <p className="text-xs text-zinc-500 leading-relaxed font-sans">Café espresso italiano recién molido, selección premium de licores fríos y estacionamiento privado de libre acceso.</p>
            </div>
          </div>

          <div className="flex flex-col p-6 bg-neutral-900/10 border border-white/5 relative luxury-corner-border hover:bg-neutral-950/40 transition-colors duration-400">
            <div className="w-10 h-10 rounded-none bg-neutral-900/60 border border-white/10 flex items-center justify-center shrink-0 mb-5 text-white">
              <Scissors className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className="text-white font-serif text-[11px] font-bold uppercase tracking-[0.25em] mb-2.5">03 // ALTA MAESTRÍA</h4>
              <p className="text-xs text-zinc-500 leading-relaxed font-sans">Estilistas con formación y certificaciones de las tendencias urbanas de Milán, Tokio y Seúl de mayor demanda internacional.</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5">
        <span className="text-[9px] text-zinc-600 font-mono tracking-[0.35em] uppercase select-none">
          DESLIZA
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-zinc-500" />
        </motion.div>
      </div>
    </section>
  );
}
