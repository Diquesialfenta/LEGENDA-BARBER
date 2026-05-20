/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Calendar, Phone, Clock, MapPin } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: (serviceId?: string) => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Opiniones', href: '#opiniones' },
    { name: 'Preguntas', href: '#faq' },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top micro-header with vital shop details (very elegant, low profile) */}
      <div className="bg-black/95 text-gray-400 border-b border-neutral-900 text-[11px] font-sans py-2.5 px-4 hidden md:block select-none z-50 relative">
        <div className="max-w-7xl mx-auto flex justify-between items-center tracking-widest">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 hover:text-white transition">
              <MapPin className="w-3.5 h-3.5 text-white" />
              Calle de las Leyendas 777, Zona VIP
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition">
              <Clock className="w-3.5 h-3.5 text-white" />
              Lunes a Sábado: 10:00 AM - 9:00 PM | Domingos: Cerrado
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+51999999999" className="flex items-center gap-1.5 hover:text-white transition">
              <Phone className="w-3.5 h-3.5 text-white" />
              +51 999 999 999
            </a>
            <span className="text-neutral-800">|</span>
            <span className="text-white font-sans font-medium tracking-widest text-[9px]">LAS LEYENDAS NUNCA MUEREN</span>
          </div>
        </div>
      </div>

      {/* Main sticky navigation header */}
      <header
        className={`fixed top-0 md:top-8 left-0 w-full z-40 transition-all duration-300 ${
          scrolled 
            ? 'bg-black/90 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.8)] border-b border-neutral-900 py-2' 
            : 'bg-transparent py-4 md:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* LOGO DIgital Replica Component: Responsive circular white badge as requested */}
          <a 
            href="#inicio" 
            onClick={(e) => { e.preventDefault(); handleNavClick('#inicio'); }}
            className="group flex items-center gap-3 focus:outline-none"
            id="barber-logo-anchor"
          >
            {/* White round container matching the actual logo image absolutely perfectly */}
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white flex flex-col items-center justify-center p-1 shadow-md group-hover:scale-105 transition-transform duration-300 relative">
              <div className="text-center flex flex-col justify-center items-center leading-none">
                {/* LEGEND'S in serif */}
                <span className="text-black font-serif font-black text-[9px] sm:text-[10px] tracking-[0.1em] scale-y-110">
                  LEGEND'S
                </span>
                
                {/* Thin horizontal black lines */}
                <div className="w-8 h-[1px] bg-black my-0.5 relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white border border-black rotate-45" />
                </div>
                
                {/* BARBERÍA VIP with subtle mini detail */}
                <span className="text-black font-sans font-black text-[5px] sm:text-[6px] tracking-[0.08em] whitespace-nowrap">
                  BARBERÍA VIP
                </span>
              </div>
            </div>

            {/* Brand text on the side (hidden on tiny displays, shown on larger) */}
            <div className="flex flex-col">
              <span className="text-white font-serif font-black tracking-widest text-sm sm:text-lg group-hover:text-stone-300 transition duration-300 leading-none">
                LEGEND'S
              </span>
              <span className="text-[9px] text-gray-500 font-sans tracking-[0.25em] font-medium uppercase mt-0.5 select-none leading-none">
                Barbería VIP
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                className="text-stone-300 hover:text-white font-sans font-medium text-xs tracking-widest transition-colors duration-200 uppercase relative py-1 group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Call to action & booking button (Desktop) */}
          <div className="hidden sm:flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: '#ffffff', color: '#000000' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenBooking()}
              className="bg-transparent text-white hover:text-black font-sans border border-neutral-800 hover:border-white px-6 py-2.5 rounded-none transition-all duration-300 tracking-[0.2em] text-[10px] font-bold flex items-center gap-2 cursor-pointer uppercase luxury-corner-border"
              id="cta-reserve-vip-button"
            >
              <Calendar className="w-3.5 h-3.5" />
              Reservar Turno
            </motion.button>
          </div>

          {/* Mobile menu triggers */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onOpenBooking()}
              className="md:hidden bg-white active:bg-stone-200 text-black p-2.5 rounded-none cursor-pointer"
              title="Reservar Turno"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 text-gray-400 hover:text-white transition cursor-pointer"
              aria-label="Abrir Menú"
              id="mobile-hamburger-trigger"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation (using Framer Motion AnimatePresence and layout overlays) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="fixed top-[60px] md:top-[115px] left-0 w-full bg-black/98 border-b border-white/10 shadow-2xl z-30 lg:hidden py-8 px-6 backdrop-blur-xl select-none"
            id="mobile-drawer-overlay"
          >
            <div className="flex flex-col gap-6 align-center">
              <div className="text-center font-sans text-[10px] text-zinc-500 tracking-[0.3em] font-semibold border-b border-neutral-900 pb-2 uppercase">
                Menú Legendario
              </div>
              <ul className="flex flex-col gap-5 items-center">
                {navItems.map((item, index) => (
                  <motion.li 
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                      className="text-stone-300 hover:text-white font-sans text-base tracking-widest font-semibold block py-1 uppercase"
                    >
                      {item.name}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="flex flex-col gap-4 mt-4 border-t border-neutral-900 pt-6">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenBooking();
                  }}
                  className="bg-white hover:bg-stone-200 text-black font-sans font-bold text-center py-3.5 tracking-widest text-xs uppercase cursor-pointer"
                >
                  RESERVAR TURNO VIP
                </button>
                <div className="text-center text-xs text-stone-500 flex flex-col gap-1 tracking-wider leading-relaxed">
                  <span>Celular: +51 999 999 999</span>
                  <span>Estilo, precisión y actitud</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
