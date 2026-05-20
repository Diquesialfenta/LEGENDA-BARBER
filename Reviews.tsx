/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, Mail, Clock, Instagram, Facebook, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] text-zinc-500 border-t border-neutral-900 pt-16 pb-8 relative z-10 select-none font-sans">
      
      {/* Upper Area grid layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Brand identity column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white flex flex-col items-center justify-center p-0.5 shrink-0">
              <span className="text-black font-serif font-black text-[8px] tracking-[0.1em] leading-none">
                LEGEND
              </span>
              <div className="w-5 h-[1px] bg-black my-0.5" />
              <span className="text-black font-sans font-extrabold text-[4.5px] tracking-[0.05em] leading-none uppercase">
                BARBER VIP
              </span>
            </div>
            <div>
              <span className="text-white font-serif font-black text-sm tracking-widest block">
                LEGEND'S
              </span>
              <span className="text-[9px] text-zinc-400 uppercase font-sans tracking-[0.2em] font-medium">
                Barbería VIP
              </span>
            </div>
          </div>
          <p className="text-xs text-zinc-500 pt-2 leading-relaxed">
            Creamos leyendas, no solo cortes. Elevamos el cuidado del caballero con diseño capilar exacto, rituales tradicionales de relax y atención de primer nivel.
          </p>
          <div className="flex items-center gap-2 pt-2">
            <a 
              href="https://instagram.com" 
              className="w-8 h-8 rounded-none bg-neutral-900/40 border border-white/5 hover:border-white text-zinc-500 hover:text-white flex items-center justify-center transition"
              aria-label="Instagram"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://facebook.com" 
              className="w-8 h-8 rounded-none bg-neutral-900/40 border border-white/5 hover:border-white text-zinc-500 hover:text-white flex items-center justify-center transition"
              aria-label="Facebook"
              target="_blank"
              rel="noreferrer"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://tiktok.com" 
              className="w-8 h-8 rounded-none bg-neutral-900/40 border border-white/5 hover:border-white text-zinc-500 hover:text-white flex items-center justify-center transition"
              aria-label="TikTok"
              target="_blank"
              rel="noreferrer"
            >
              <span className="text-[10px] font-mono font-black scale-y-110">d</span>
            </a>
          </div>
        </div>

        {/* Schedule Opening Hours column */}
        <div className="space-y-4 col-span-1">
          <h4 className="text-white font-sans text-xs font-bold tracking-widest uppercase flex items-center gap-2">
            <Clock className="w-4 h-4 text-white" />
            Horarios
          </h4>
          <div className="w-8 h-[1px] bg-white/20" />
          
          <ul className="space-y-3.5 text-xs text-zinc-500 font-sans">
            <li className="flex justify-between items-center border-b border-white/5 pb-2">
              <span>Lunes a Sábado</span>
              <span className="text-white font-mono font-medium">10:00 AM - 9:00 PM</span>
            </li>
            <li className="flex justify-between items-center text-zinc-700">
              <span>Domingos</span>
              <span className="font-sans font-bold tracking-widest text-zinc-650 uppercase text-[10px]">Cerrado</span>
            </li>
          </ul>
        </div>

        {/* Contact info column */}
        <div className="space-y-4">
          <h4 className="text-white font-sans text-xs font-bold tracking-widest uppercase flex items-center gap-2">
            <MapPin className="w-4 h-4 text-white" />
            Ubícanos
          </h4>
          <div className="w-8 h-[1px] bg-white/20" />

          <ul className="space-y-3 text-xs text-zinc-500">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
              <span className="leading-relaxed">Calle de las Leyendas 777, Miraflores, Lima, Perú</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-3.5 h-3.5 text-white shrink-0" />
              <a href="tel:+51999999999" className="hover:text-white transition font-mono">
                +51 999 999 999
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-3.5 h-3.5 text-white shrink-0" />
              <a href="mailto:vip@legendsbarber.com" className="hover:text-white transition">
                vip@legendsbarber.com
              </a>
            </li>
          </ul>
        </div>

        {/* Map Coordinates block */}
        <div className="space-y-4">
          <h4 className="text-white font-sans text-xs font-bold tracking-widest uppercase flex items-center gap-2">
            Ubicación Digital
          </h4>
          <div className="w-8 h-[1px] bg-white/20" />

          <div className="w-full h-28 bg-[#090909] border border-white/5 p-1 relative overflow-hidden luxury-corner-border">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px]" />
            
            <div className="absolute inset-0 flex flex-col justify-between p-3 z-10 text-center items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-white animate-ping absolute" style={{ top: '45%', left: '50%' }} />
              <div className="w-3 h-3 rounded-full bg-white border-2 border-zinc-950 shadow-md absolute" style={{ top: '45%', left: '50%' }} />
              
              <div className="absolute bottom-2 left-2 bg-black/95 border border-white/10 px-2.5 py-1 text-[7px] font-sans text-zinc-400 tracking-widest luxury-corner-border">
                LIMA, MIRAFLORES
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Lower area links & up arrow block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px]">
        <div>
          <span>&copy; {new Date().getFullYear()} Legend's Barbería Vip. Todos los derechos reservados. </span>
          <span className="text-zinc-700 block sm:inline sm:ml-2">| Diseñado exclusivamente para Leyendas urbanas.</span>
        </div>

        <button
          onClick={scrollToTop}
          className="w-8 h-8 rounded-none bg-neutral-900/40 border border-white/5 hover:border-white text-zinc-500 hover:text-white flex items-center justify-center transition cursor-pointer"
          title="Subir de vuelta"
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>

    </footer>
  );
}
