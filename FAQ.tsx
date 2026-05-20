/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Star, MessageSquareQuote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Reviews() {
  return (
    <section id="opiniones" className="py-24 bg-[#050505] border-t border-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] text-zinc-500 font-mono tracking-[0.3em] font-semibold uppercase block mb-3">
            OPINIONES DE REGULARES VIP
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-white uppercase tracking-tight">
            El Muro de <span className="mono-text-gradient font-black">Leyendas</span>
          </h2>
          <div className="w-16 h-[1px] bg-white/20 mx-auto mt-5" />
          <p className="text-xs text-zinc-500 mt-4 max-w-xl mx-auto font-sans leading-relaxed">
            La lealtad de nuestros distinguidos clientes es nuestro mayor orgullo. Conoce la experiencia real contada por quienes confían en nuestra precisión.
          </p>
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => {
            return (
              <motion.div
                whileHover={{ y: -4, borderColor: 'rgba(255, 255, 255, 0.4)' }}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                key={testimonial.id}
                className="bg-neutral-950/80 border border-white/5 p-6 sm:p-8 relative flex flex-col justify-between rounded-none luxury-corner-border"
              >
                {/* Visual Quote mark */}
                <span className="absolute right-6 top-6 text-zinc-900">
                  <MessageSquareQuote className="w-10 h-10 opacity-30" />
                </span>

                <div className="space-y-4">
                  {/* Star row */}
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-white fill-white" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-zinc-350 text-xs sm:text-sm leading-relaxed italic z-10 relative font-sans">
                    "{testimonial.comment}"
                  </p>
                </div>

                {/* Profiler alignment */}
                <div className="flex items-center gap-4 mt-8 pt-5 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-white/15 shrink-0">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-full h-full object-cover grayscale"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-sans font-extrabold text-xs uppercase tracking-wide">
                      {testimonial.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[9px] text-zinc-400 font-mono tracking-wider">
                        {testimonial.serviceType}
                      </span>
                      <span className="text-[9px] text-zinc-650">•</span>
                      <span className="text-[9px] text-zinc-500 font-mono">
                        {testimonial.date}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Brand Banner Checkpoint */}
        <div className="mt-24 p-8 sm:p-16 border border-white/5 bg-neutral-950/80 text-center relative overflow-hidden rounded-none luxury-corner-border">
          <h3 className="text-2xl sm:text-3xl font-serif font-black text-white uppercase tracking-wider mb-3">
            ¿Listo para tu transformación?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto mb-10 font-sans leading-relaxed tracking-wide">
            Únete al selecto grupo de caballeros que no se conforman con lo ordinario. En Legend's esculpimos cortes con estilo, precisión y actitud.
          </p>
          <a
            href="#reservas"
            className="inline-block bg-white hover:bg-stone-200 text-black font-sans font-black text-xs px-10 py-5 tracking-[0.2em] uppercase transition-all duration-300 luxury-corner-border shadow-2xl"
          >
            Reservar Turno De Honor
          </a>
        </div>

      </div>
    </section>
  );
}
