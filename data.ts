/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, Clock, Scissors, Check, Ticket, X, Printer, Copy, Award } from 'lucide-react';
import { BARBER_SERVICES, BARBERS_TEAM } from '../data';
import { Booking } from '../types';

interface BookingWidgetProps {
  initialServiceId?: string;
  initialBarberId?: string;
  onClose?: () => void;
}

export default function BookingWidget({ initialServiceId, initialBarberId, onClose }: BookingWidgetProps) {
  // Booking Form State
  const [selectedServiceId, setSelectedServiceId] = useState(initialServiceId || BARBER_SERVICES[0].id);
  const [selectedBarberId, setSelectedBarberId] = useState(initialBarberId || BARBERS_TEAM[0].id);
  
  // Date Picker Carousel
  const [selectedDate, setSelectedDate] = useState('');
  const [dateList, setDateList] = useState<{ dayName: string; dayNum: number; monthName: string; fullDate: string }[]>([]);

  // Time Slots
  const timeSlots = [
    '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', 
    '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'
  ];
  const [selectedTime, setSelectedTime] = useState(timeSlots[0]);

  // Client Details
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');

  // UI Flow Control State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [savedReservations, setSavedReservations] = useState<Booking[]>([]);
  const [activeTab, setActiveTab] = useState<'nuevo' | 'historial'>('nuevo');
  const [copySuccess, setCopySuccess] = useState(false);

  // Generate date list relative to May 20, 2026
  useEffect(() => {
    const list = [];
    const baseDate = new Date('2026-05-20T12:00:00Z');
    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

    for (let i = 0; i < 7; i++) {
      const next = new Date(baseDate);
      next.setDate(baseDate.getDate() + i);

      list.push({
        dayName: dayNames[next.getDay()],
        dayNum: next.getDate(),
        monthName: monthNames[next.getMonth()],
        fullDate: next.toISOString().split('T')[0]
      });
    }

    setDateList(list);
    const firstActive = list.find(d => d.dayName !== 'Dom') || list[0];
    setSelectedDate(firstActive.fullDate);
  }, []);

  // Sync initial selections if modified externally
  useEffect(() => {
    if (initialServiceId) setSelectedServiceId(initialServiceId);
  }, [initialServiceId]);

  useEffect(() => {
    if (initialBarberId) setSelectedBarberId(initialBarberId);
  }, [initialBarberId]);

  // Load existing reservations from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('legends_barber_reservations');
    if (stored) {
      try {
        setSavedReservations(JSON.parse(stored));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newBooking: Booking = {
        id: `L-PASS-${Math.floor(10000 + Math.random() * 90000)}`,
        serviceId: selectedServiceId,
        barberId: selectedBarberId,
        date: selectedDate,
        time: selectedTime,
        customerName: customerName,
        customerPhone: customerPhone,
        notes: notes
      };

      const updatedReservations = [newBooking, ...savedReservations];
      setSavedReservations(updatedReservations);
      localStorage.setItem('legends_barber_reservations', JSON.stringify(updatedReservations));

      setConfirmedBooking(newBooking);
      setIsSubmitting(false);
    }, 1500);
  };

  const handleCopyTicket = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDeleteReservation = (id: string) => {
    const updated = savedReservations.filter(r => r.id !== id);
    setSavedReservations(updated);
    localStorage.setItem('legends_barber_reservations', JSON.stringify(updated));
  };

  const activeService = BARBER_SERVICES.find(s => s.id === selectedServiceId) || BARBER_SERVICES[0];
  const activeBarber = BARBERS_TEAM.find(b => b.id === selectedBarberId) || BARBERS_TEAM[0];

  return (
    <div className="bg-[#0a0a0a]/90 border border-white/5 shadow-2xl overflow-hidden self-start scroll-mt-24 rounded-none luxury-corner-border backdrop-blur-md">
      
      {/* Widget Header tabs */}
      <div className="flex border-b border-white/5 bg-neutral-950">
        <button
          onClick={() => { setActiveTab('nuevo'); setConfirmedBooking(null); }}
          className={`flex-1 py-4 text-center font-sans text-[10px] tracking-[0.25em] uppercase font-bold border-r border-white/5 transition-all duration-300 pointer-events-auto cursor-pointer ${
            activeTab === 'nuevo' 
              ? 'bg-neutral-900/80 text-white border-b border-b-white font-black' 
              : 'text-zinc-500 hover:text-white hover:bg-neutral-900/40'
          }`}
        >
          <span className="flex items-center justify-center gap-2">
            <Ticket className="w-3.5 h-3.5" />
            RESERVAR TURNO VIP
          </span>
        </button>
        <button
          onClick={() => { setActiveTab('historial'); setConfirmedBooking(null); }}
          className={`flex-1 py-4 text-center font-sans text-[10px] tracking-[0.25em] uppercase font-bold transition-all duration-300 pointer-events-auto cursor-pointer ${
            activeTab === 'historial' 
              ? 'bg-neutral-900/80 text-white border-b border-b-white font-black' 
              : 'text-zinc-500 hover:text-white hover:bg-neutral-900/40'
          }`}
        >
          <span className="flex items-center justify-center gap-2">
            <Calendar className="w-3.5 h-3.5" />
            MIS PASED ({savedReservations.length})
          </span>
        </button>
      </div>

      <div className="p-6 sm:p-10">
        <AnimatePresence mode="wait">
          
          {/* FLOW A: LOADING STATE */}
          {isSubmitting && (
            <motion.div
              key="submitting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 flex flex-col items-center justify-center text-center"
            >
              <div className="relative w-12 h-12 mb-6">
                <div className="absolute inset-0 border border-white/5 rounded-full" />
                <div className="absolute inset-0 border border-t-white rounded-full animate-spin" />
              </div>
              <h3 className="text-white font-sans font-bold text-sm tracking-[0.2em] uppercase">
                Procesando Reserva
              </h3>
              <p className="text-zinc-500 text-xs mt-2 font-sans tracking-wide">
                Registrando tu lugar con el maestro barbero...
              </p>
            </motion.div>
          )}

          {/* FLOW B: TICKET VOUCHER CONFIRMED */}
          {!isSubmitting && confirmedBooking && activeTab === 'nuevo' && (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Success Header */}
              <div className="text-center">
                <div className="w-10 h-10 bg-white rounded-none flex items-center justify-center mx-auto mb-3.5">
                  <Check className="w-5 h-5 text-black stroke-[3.5]" />
                </div>
                <h3 className="text-white font-sans font-bold text-base tracking-widest uppercase">
                  Turno Agendado con Éxito
                </h3>
                <p className="text-zinc-500 text-xs mt-1.5 font-sans">
                  Tu pase de acceso ha sido emitido. Presentalo a tu llegada.
                </p>
              </div>

              {/* TICKET CARD (Monochrome "Legend's Pass") */}
              <div 
                id="printable-vip-ticket"
                className="bg-neutral-900/40 border border-dashed border-white/20 p-5 sm:p-6 relative overflow-hidden"
              >
                {/* Side notches */}
                <div className="absolute top-1/2 -left-3.5 w-7 h-7 bg-[#050505] border border-white/5 rounded-full -translate-y-1/2 z-10" />
                <div className="absolute top-1/2 -right-3.5 w-7 h-7 bg-[#050505] border border-white/5 rounded-full -translate-y-1/2 z-10" />

                <div className="absolute -top-12 -left-12 w-24 h-24 bg-white/5 blur-2xl rounded-full" />

                {/* Ticket Brand Banner */}
                <div className="flex justify-between items-start border-b border-dashed border-white/10 pb-4 mb-4">
                  <div>
                    <span className="text-zinc-400 font-mono text-[9px] font-bold uppercase tracking-widest">
                      BARBERÍA VIP PASS
                    </span>
                    <h4 className="text-white font-serif font-black text-xs uppercase tracking-wide">LEGEND’S</h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-zinc-500 uppercase font-mono">Pase ID</span>
                    <p className="text-xs font-mono font-bold text-white tracking-widest">{confirmedBooking.id}</p>
                  </div>
                </div>

                {/* Ticket Core Data rows */}
                <div className="grid grid-cols-2 gap-4 text-xs mb-4">
                  <div className="space-y-1">
                    <span className="text-zinc-500 font-sans uppercase text-[8px] tracking-wider block">Leyenda (Cliente)</span>
                    <span className="text-white font-sans font-semibold text-sm line-clamp-1">{confirmedBooking.customerName}</span>
                  </div>
                  <div className="space-y-1 text-right">
                    <span className="text-zinc-500 font-sans uppercase text-[8px] tracking-wider block">Contacto</span>
                    <span className="text-white font-mono">{confirmedBooking.customerPhone}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-zinc-500 font-sans uppercase text-[8px] tracking-wider block">Maestro Barbero</span>
                    <span className="text-neutral-300 font-sans font-medium flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-white" />
                      {BARBERS_TEAM.find(b => b.id === confirmedBooking.barberId)?.name?.split('"')[0]}
                    </span>
                  </div>
                  <div className="space-y-1 text-right">
                    <span className="text-zinc-500 font-sans uppercase text-[8px] tracking-wider block">Inversión</span>
                    <span className="text-white font-mono font-bold text-sm">
                      S/ {(BARBER_SERVICES.find(s => s.id === confirmedBooking.serviceId)?.price || 0).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Selected Date & Hour block */}
                <div className="bg-neutral-950/80 py-3 px-4 border border-white/5 flex items-center justify-between text-xs mb-4">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-white" />
                    <div>
                      <span className="text-zinc-500 block text-[8px] uppercase">Día Pactado</span>
                      <span className="text-white font-sans text-xs font-semibold">
                        {(() => {
                          const dateObj = new Date(`${confirmedBooking.date}T12:00:00Z`);
                          const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
                          return `${days[dateObj.getDay()]} ${dateObj.getDate()}`;
                        })()}
                      </span>
                    </div>
                  </div>
                  <div className="h-6 w-[1px] bg-white/10" />
                  <div className="flex items-center gap-2.5 text-right">
                    <Clock className="w-4 h-4 text-white" />
                    <div className="text-left">
                      <span className="text-zinc-500 block text-[8px] uppercase">Hora de Llegada</span>
                      <span className="text-white font-mono font-bold text-xs">{confirmedBooking.time}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1 mb-4 text-xs border-b border-white/5 pb-4">
                  <span className="text-zinc-500 font-sans uppercase text-[8px] tracking-wider block">Servicio Solicitado</span>
                  <span className="text-white font-sans font-bold uppercase tracking-widest text-xs">
                    {BARBER_SERVICES.find(s => s.id === confirmedBooking.serviceId)?.name}
                  </span>
                </div>

                {/* Simulated Barcode representing boarding pass */}
                <div className="pt-2 flex flex-col items-center">
                  <div className="w-full h-7 bg-white/10 relative overflow-hidden flex items-end justify-center py-0.5">
                    <div className="absolute inset-0 flex justify-between px-4 items-stretch opacity-60">
                      {[...Array(38)].map((_, i) => (
                        <div 
                          key={i} 
                          className={`bg-white ${i % 3 === 0 ? 'w-1' : i % 5 === 0 ? 'w-2' : 'w-[0.5px]'}`} 
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-[9px] text-zinc-500 font-mono tracking-[0.40em] uppercase mt-2.5 select-none text-center">
                    * {confirmedBooking.id} *
                  </span>
                </div>
              </div>

              {/* Action Tools */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyTicket(confirmedBooking.id)}
                  className="flex-1 py-3 px-4 bg-neutral-900 border border-white/5 hover:bg-neutral-800 text-stone-300 font-sans text-xs font-semibold rounded-none flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Copy className="w-3.5 h-3.5 text-white" />
                  {copySuccess ? '¡Copiado!' : 'Copiar Código'}
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="py-3 px-5 bg-neutral-900 border border-white/5 hover:bg-neutral-800 text-stone-300 font-sans text-xs font-semibold rounded-none flex items-center justify-center gap-2 cursor-pointer transition-all"
                  title="Imprimir"
                >
                  <Printer className="w-3.5 h-3.5 text-white" />
                  Imprimir
                </button>
              </div>

              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="w-full py-4 bg-white hover:bg-stone-200 text-black font-sans text-xs font-bold tracking-widest uppercase cursor-pointer text-center"
              >
                Reservar Otro Turno
              </button>
            </motion.div>
          )}

          {/* FLOW C: LOG IN / BOOKING FORM CONTAINER */}
          {!isSubmitting && !confirmedBooking && activeTab === 'nuevo' && (
            <motion.form
              key="booking-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleBooking}
              className="space-y-6"
            >
              {/* Step 1: Service Selector */}
              <div className="space-y-2">
                <label className="text-[9px] font-sans font-extrabold text-[#999999] tracking-[0.25em] uppercase block">
                  01 // SELECT SERVICIO ÉLITE
                </label>
                <div className="relative">
                  <Scissors className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-450 z-10" />
                  <select
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full bg-[#111111]/80 hover:bg-[#161616]/80 text-[11px] font-medium border border-white/5 hover:border-white/10 text-white pl-11 pr-5 py-4 uppercase font-sans tracking-[0.15em] focus:outline-none focus:border-white/40 cursor-pointer transition-all duration-300 rounded-none inline-block appearance-none z-0"
                  >
                    {BARBER_SERVICES.map((s) => (
                      <option key={s.id} value={s.id} className="bg-neutral-950 text-white">
                        {s.name} — S/ {s.price}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center px-2 text-zinc-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 205 205"><path d="M7 10l5 5 5-5z"/></svg>
                  </div>
                </div>
              </div>

              {/* Step 2: Barber Selector */}
              <div className="space-y-2">
                <label className="text-[9px] font-sans font-extrabold text-[#999999] tracking-[0.25em] uppercase block">
                  02 // SELECCIONAR BARBERO
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-450 z-10" />
                  <select
                    value={selectedBarberId}
                    onChange={(e) => setSelectedBarberId(e.target.value)}
                    className="w-full bg-[#111111]/80 hover:bg-[#161616]/80 text-[11px] font-medium border border-white/5 hover:border-white/10 text-white pl-11 pr-5 py-4 uppercase font-sans tracking-[0.15em] focus:outline-none focus:border-white/40 cursor-pointer transition-all duration-300 rounded-none inline-block appearance-none z-0"
                  >
                    {BARBERS_TEAM.map((b) => (
                      <option key={b.id} value={b.id} className="bg-neutral-950 text-white">
                        {b.name.replace(/"/g, '')} ({b.specialty})
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center px-1 text-zinc-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 205 205"><path d="M7 10l5 5 5-5z"/></svg>
                  </div>
                </div>
              </div>

              {/* Step 3: Date Carousel Picker */}
              <div className="space-y-3">
                <label className="text-[9px] font-sans font-extrabold text-[#999999] tracking-[0.25em] uppercase block text-left">
                  03 // AGENDAR FECHA
                </label>
                
                <div className="flex gap-2 overflow-x-auto pb-2.5 scrollbar-none select-none">
                  {dateList.map((d) => {
                    const isSelected = selectedDate === d.fullDate;
                    const isClosed = d.dayName === 'Dom';

                    return (
                      <button
                        type="button"
                        key={d.fullDate}
                        disabled={isClosed}
                        onClick={() => setSelectedDate(d.fullDate)}
                        className={`pt-4 pb-3.5 px-4.5 flex flex-col items-center justify-center shrink-0 border transition-all duration-300 cursor-pointer select-none rounded-none relative ${
                          isSelected
                            ? 'bg-white border-white text-black font-extrabold shadow-2xl scale-[1.03] z-10'
                            : isClosed
                            ? 'bg-neutral-950/20 border-white/5 text-zinc-800 cursor-not-allowed opacity-30'
                            : 'bg-[#111111]/80 border-white/5 text-zinc-450 hover:border-white/20 hover:text-white hover:bg-neutral-900/60'
                        }`}
                      >
                        {isSelected && <span className="absolute top-1 w-1 h-1 bg-black rounded-full" />}
                        <span className="text-[7.5px] font-sans uppercase tracking-[0.2em] leading-none mb-2 block">
                          {d.dayName}
                        </span>
                        <span className="text-lg font-mono font-bold leading-none mb-1.5 block">
                          {d.dayNum}
                        </span>
                        <span className="text-[7.5px] font-sans uppercase opacity-80 leading-none block">
                          {d.monthName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Hour Picker */}
              <div className="space-y-3">
                <label className="text-[9px] font-sans font-extrabold text-[#999999] tracking-[0.25em] uppercase block">
                  04 // SELECCIONAR HORA DE LLEGADA
                </label>
                <div className="grid grid-cols-4 gap-2 max-h-36 overflow-y-auto pr-1 border border-white/5 p-2 bg-[#111111]/40">
                  {timeSlots.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        type="button"
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 text-[10px] font-mono font-extrabold transition-all duration-200 cursor-pointer text-center border ${
                          isSelected
                            ? 'bg-white border-white text-black font-bold scale-[1.02] shadow-lg'
                            : 'bg-[#111111]/60 hover:bg-[#1a1a1a] border-transparent text-zinc-400 hover:text-white hover:border-white/5'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 5: Contact Details */}
              <div className="space-y-5 pt-5 border-t border-white/5">
                <div className="space-y-2">
                  <label className="text-[9px] font-sans font-extrabold text-[#999999] tracking-[0.25em] uppercase block">
                    05 // NOMBRE Y APELLIDOS DEL TITULAR
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={40}
                    placeholder="Ej. Carlos Mendoza"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-[#111111]/80 border border-white/5 hover:border-white/20 focus:border-white text-white px-5 py-4 text-xs font-sans tracking-wide rounded-none focus:outline-none placeholder-zinc-700 transition-all duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-sans font-extrabold text-[#999999] tracking-[0.25em] uppercase block">
                    06 // CELULAR DE CONTACTO (CONFIRMACIÓN)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Ej. +51 999 999 999"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-[#111111]/80 border border-white/5 hover:border-white/20 focus:border-white text-white px-5 py-4 text-xs font-mono rounded-none focus:outline-none placeholder-zinc-700 transition-all duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[8.5px] font-sans font-extrabold text-zinc-500 tracking-[0.15em] uppercase block">
                    Notas o Requerimientos Especiales (Opcional)
                  </label>
                  <textarea
                    placeholder="Ej. Deseo un diseño urbano especial"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-[#111111]/80 border border-white/5 hover:border-white/20 focus:border-white text-white p-4 text-xs rounded-none focus:outline-none resize-none placeholder-zinc-700 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Summary and button */}
              <div className="pt-3">
                <div className="bg-[#111111]/30 border border-white/5 p-5 text-xs space-y-3 mb-5 luxury-corner-border">
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 font-sans tracking-widest text-[8.5px] uppercase">Servicio Seleccionado</span>
                    <span className="text-white font-sans text-xs font-bold uppercase tracking-wider">{activeService.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 font-sans tracking-widest text-[8.5px] uppercase">Especialista Asignado</span>
                    <span className="text-white font-sans text-xs font-bold uppercase tracking-wider">{activeBarber.name.split('"')[0]}</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-dashed border-white/10 pt-3.5 font-bold">
                    <span className="text-zinc-400 font-sans text-[10px] tracking-widest uppercase">TOTAL AL FINALIZAR</span>
                    <span className="text-white text-lg font-mono font-black">S/ {activeService.price.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white hover:bg-stone-200 text-black font-sans font-black py-5 tracking-[0.25em] text-xs uppercase cursor-pointer transition-all duration-300 luxury-corner-border shadow-2xl"
                >
                  CONFIRMAR AGENDA VIP
                </button>
              </div>
            </motion.form>
          )}

          {/* FLOW D: RESERVATION PAST HISTORY REVIEW */}
          {activeTab === 'historial' && (
            <motion.div
              key="history-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4 min-h-[300px]"
            >
              <h3 className="text-white font-sans font-bold text-xs uppercase tracking-widest border-b border-white/5 pb-3">
                Tus Membresías Pendientes
              </h3>

              {savedReservations.length === 0 ? (
                <div className="py-12 text-center text-zinc-500 space-y-3">
                  <Ticket className="w-8 h-8 text-zinc-700 mx-auto" strokeWidth={1.5} />
                  <p className="text-xs font-sans">No tienes reservas registradas en este navegador.</p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('nuevo')}
                    className="text-xs text-white underline uppercase tracking-widest font-bold hover:text-stone-300"
                  >
                    Agendar ahora mismo
                  </button>
                </div>
              ) : (
                <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                  {savedReservations.map((res) => {
                    const resSvc = BARBER_SERVICES.find(s => s.id === res.serviceId);
                    const resBarber = BARBERS_TEAM.find(b => b.id === res.barberId);
                    
                    return (
                      <div 
                        key={res.id} 
                        className="p-4 bg-neutral-900/60 border border-white/5 hover:border-white/10 text-xs rounded-none relative"
                      >
                        <button
                          type="button"
                          onClick={() => handleDeleteReservation(res.id)}
                          className="absolute right-3 top-3 text-zinc-500 hover:text-white transition cursor-pointer"
                          title="Cancelar Turno"
                        >
                          <X className="w-4 h-4" />
                        </button>

                        <div className="flex justify-between pr-6 mb-1">
                          <span className="text-white font-mono font-bold tracking-wider">{res.id}</span>
                          <span className="text-zinc-500 font-mono text-[10px]">{res.date}</span>
                        </div>

                        <div className="font-sans font-bold text-white uppercase text-xs mb-2 tracking-wide">
                          {resSvc?.name || 'Servicio Barbería'}
                        </div>

                        <div className="text-[11px] text-zinc-400 font-sans space-y-1">
                          <p>Barbero: <span className="text-white">{resBarber?.name?.replace(/"/g, '')}</span></p>
                          <p>Hora pactada: <span className="text-white font-semibold">{res.time}</span></p>
                          <p>Cliente: <span className="text-white">{res.customerName}</span></p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
