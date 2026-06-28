/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Calendar as CalendarIcon, Clock, ShieldCheck, Check, Sparkles, MessageSquare, Mail, AlertCircle, X, CreditCard, ChevronRight } from "lucide-react";
import { SERVICES } from "../data";
import { BookingService } from "../types";

interface BookingPanelProps {
  onOpenCheckoutModal: (service: BookingService, date: string, time: string) => void;
  bookingSuccessData: {
    service: BookingService;
    date: string;
    time: string;
  } | null;
  onClearBookingSuccess: () => void;
}

export default function BookingPanel({ onOpenCheckoutModal, bookingSuccessData, onClearBookingSuccess }: BookingPanelProps) {
  const [selectedService, setSelectedService] = useState<BookingService>(SERVICES[0]);
  const [selectedDay, setSelectedDay] = useState<number>(10); // Default Friday July 10
  const [selectedTime, setSelectedTime] = useState<string>("11:30 AM");

  // Simple static July 2026 calendar data (as of current local time late June 2026, July is perfect)
  const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const startOffset = 3; // July 2026 starts on Wednesday
  const totalDays = 31;

  const handleDayClick = (day: number) => {
    setSelectedDay(day);
    if (onClearBookingSuccess) onClearBookingSuccess();
  };

  const handleServiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const service = SERVICES.find((s) => s.id === e.target.value);
    if (service) {
      setSelectedService(service);
    }
    if (onClearBookingSuccess) onClearBookingSuccess();
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    if (onClearBookingSuccess) onClearBookingSuccess();
  };

  const handleSecureWithDeposit = () => {
    const formattedDate = `Friday, July ${selectedDay}, 2026`;
    onOpenCheckoutModal(selectedService, formattedDate, selectedTime);
  };

  const timeSlots = ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "07:00 PM"];

  return (
    <section id="booking" className="relative bg-brand-cream py-20 lg:py-28 border-b border-brand-gold/10 overflow-hidden">
      
      {/* Background Soft Gradients */}
      <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-brand-sand/30 blur-3xl" />
      <div className="absolute bottom-[-15%] right-[-10%] h-[600px] w-[600px] rounded-full bg-brand-gold/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Experience Details & Custom Portrait */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <div className="space-y-4">
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-pink font-bold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                The Atelier Suite
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-brand-espresso leading-tight">
                An Unhurried <br />
                <span className="italic text-brand-pink">Salon Experience</span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-brand-charcoal leading-relaxed max-w-md">
                We design with patience. Our sessions are private, strictly 1-on-1, allowing our master artisans to provide thorough scalp therapy, hydration misting, and pristine styling.
              </p>
            </div>

            {/* Curated Benefits */}
            <div className="space-y-3.5 max-w-sm">
              <div className="flex items-start space-x-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-stone text-brand-pink mt-0.5 border border-brand-pink/25 text-[10px]">✓</div>
                <div>
                  <h4 className="font-serif text-sm font-medium text-brand-espresso">Private Styling Sanctuary</h4>
                  <p className="font-sans text-[11px] text-brand-charcoal font-light">Never crowded. Enjoy personal air filter systems and custom aromatherapy.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-stone text-brand-pink mt-0.5 border border-brand-pink/25 text-[10px]">✓</div>
                <div>
                  <h4 className="font-serif text-sm font-medium text-brand-espresso">Micro-Mist Steam Ritual</h4>
                  <p className="font-sans text-[11px] text-brand-charcoal font-light">Every styling session begins with clinical hydration vaporization treatment.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-stone text-brand-pink mt-0.5 border border-brand-pink/25 text-[10px]">✓</div>
                <div>
                  <h4 className="font-serif text-sm font-medium text-brand-espresso">Organic Elixir Tea Service</h4>
                  <p className="font-sans text-[11px] text-brand-charcoal font-light">Complimentary cold-pressed wellness tea custom formulated for Lady Ayri clients.</p>
                </div>
              </div>
            </div>

            {/* Elegant Portrait */}
            <div className="rounded-lg overflow-hidden border border-brand-gold/25 aspect-[4/3] relative shadow-lg">
              <img
                src="/src/assets/images/luxury_salon_portrait_1782624624187.jpg"
                alt="Lady Ayri beauty hair salon campaign"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/50 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="font-serif text-sm text-brand-cream italic">"The texture was soft, the steam was nourishing, the result was elite."</p>
                <p className="font-sans text-[9px] uppercase tracking-widest text-brand-gold font-bold mt-1">Sasha M., Client</p>
              </div>
            </div>
          </div>

          {/* Right Column: Virtual App Mockup Booking Panel */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            
            {/* Real-time SMS and Email notification container shown right here when booking is confirmed! */}
            {bookingSuccessData && (
              <div className="mb-6 rounded-lg bg-emerald-950/40 border border-emerald-500/30 p-5 shadow-lg animate-fade-in text-emerald-100">
                <div className="flex items-start justify-between border-b border-emerald-500/20 pb-3 mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-brand-espresso font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-emerald-400">
                        APPOINTMENT SECURED WITH DEPOSIT
                      </h3>
                      <p className="font-sans text-[11px] text-emerald-300">
                        SMS & Email notifications dispatched successfully!
                      </p>
                    </div>
                  </div>
                  <button
                    id="btn-dismiss-success-banner"
                    onClick={onClearBookingSuccess}
                    className="p-1 hover:bg-emerald-950 rounded text-emerald-400 transition"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Simulated SMS Log Visualizer */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* SMS Client */}
                  <div className="bg-brand-sand border border-emerald-500/20 rounded-md p-3.5 shadow-sm">
                    <div className="flex items-center justify-between border-b border-emerald-500/10 pb-2 mb-2">
                      <span className="font-sans text-[9px] uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1">
                        <MessageSquare className="h-3 w-3" /> CLIENT SMS RECEIPT
                      </span>
                      <span className="font-mono text-[9px] text-emerald-500">Just now</span>
                    </div>
                    <p className="font-sans text-[11px] text-brand-charcoal leading-relaxed font-light">
                      "Hey Queen! Your Lady Ayri <strong className="text-brand-gold">{bookingSuccessData.service.name}</strong> is confirmed for <strong className="text-brand-gold">{bookingSuccessData.date}</strong> at <strong className="text-brand-gold">{bookingSuccessData.time}</strong>. Your deposit of <strong className="text-brand-gold">${bookingSuccessData.service.deposit}</strong> was processed. Location: 122 Luxury Atelier Lane. We can't wait to pamper you!"
                    </p>
                  </div>

                  {/* SMS Stylist */}
                  <div className="bg-brand-sand border border-emerald-500/20 rounded-md p-3.5 shadow-sm">
                    <div className="flex items-center justify-between border-b border-emerald-500/10 pb-2 mb-2">
                      <span className="font-sans text-[9px] uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1">
                        <MessageSquare className="h-3 w-3" /> STYLIST SMS RECEIPT
                      </span>
                      <span className="font-mono text-[9px] text-emerald-500">Just now</span>
                    </div>
                    <p className="font-sans text-[11px] text-brand-charcoal leading-relaxed font-light">
                      "Lady Ayri System // New booking confirmed! <strong className="text-brand-gold">{bookingSuccessData.service.name}</strong> scheduled for <strong className="text-brand-gold">{bookingSuccessData.date}</strong> at <strong className="text-brand-gold">{bookingSuccessData.time}</strong>. Deposit of <strong className="text-brand-gold">${bookingSuccessData.service.deposit}</strong> is secured in escrow. Prepare organic tea formula."
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Smart Phone-like Virtual Booking interface card */}
            <div className="rounded-xl border border-brand-gold/25 bg-brand-cream shadow-2xl p-6 sm:p-8 space-y-6 flex flex-col justify-between">
              
              {/* Device Header Simulator */}
              <div className="flex items-center justify-between border-b border-brand-gold/15 pb-4">
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-brand-taupe font-semibold">
                    LADY AYRI Bespoke Booking Suite v1.4
                  </span>
                </div>
                <div className="flex items-center space-x-1.5 bg-brand-pink/10 px-2.5 py-1 rounded text-[9px] text-brand-pink font-bold tracking-widest border border-brand-pink/20">
                  <span>SECURED</span>
                </div>
              </div>

              {/* SERVICE SELECTION DROPDOWN */}
              <div className="space-y-2">
                <label className="block font-serif text-sm font-medium uppercase tracking-wider text-brand-espresso">
                  1. Select Bespoke Service
                </label>
                <div className="relative">
                  <select
                    id="service-selector"
                    value={selectedService.id}
                    onChange={handleServiceChange}
                    className="w-full bg-brand-stone text-brand-espresso border border-brand-gold/20 rounded-md py-3.5 px-4 text-xs font-medium uppercase tracking-wider focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold cursor-pointer"
                  >
                    {SERVICES.map((serv) => (
                      <option key={serv.id} value={serv.id}>
                        {serv.name} — ${serv.price} (${serv.deposit} deposit)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Selected Service Detailed Specs */}
                <div className="bg-brand-sand/30 border border-brand-gold/10 rounded-md p-4 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-serif font-semibold text-brand-espresso uppercase tracking-wider">
                      {selectedService.name}
                    </span>
                    <span className="font-sans text-[11px] text-brand-taupe flex items-center gap-1 bg-brand-cream rounded px-2 py-0.5 border border-brand-gold/5">
                      <Clock className="h-3 w-3 text-brand-gold" />
                      {selectedService.duration}
                    </span>
                  </div>
                  <p className="font-sans text-[11px] text-brand-charcoal/80 font-light leading-relaxed">
                    {selectedService.description}
                  </p>
                </div>
              </div>

              {/* CALENDAR DATE SELECTION GRID */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="block font-serif text-sm font-medium uppercase tracking-wider text-brand-espresso">
                    2. Select Date (July 2026)
                  </label>
                  <span className="font-sans text-[10px] text-brand-gold uppercase tracking-wider font-bold">
                    July {selectedDay}, 2026
                  </span>
                </div>

                {/* Calendar Core */}
                <div className="border border-brand-gold/15 rounded-md p-4 bg-brand-cream/60">
                  <div className="flex items-center justify-between mb-4 border-b border-brand-gold/10 pb-2">
                    <span className="font-serif text-sm font-semibold text-brand-espresso tracking-wide">
                      July 2026
                    </span>
                    <span className="font-sans text-[10px] uppercase tracking-widest text-brand-taupe font-bold">
                      Atelier Hours: 9am - 9pm
                    </span>
                  </div>

                  {/* Grid Headers */}
                  <div className="grid grid-cols-7 gap-1 text-center mb-1">
                    {daysOfWeek.map((day, idx) => (
                      <div key={idx} className="font-sans text-[10px] uppercase tracking-widest text-brand-taupe/70 font-bold py-1">
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Grid Days */}
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {/* Blank slots */}
                    {Array.from({ length: startOffset }).map((_, idx) => (
                      <div key={`blank-${idx}`} className="py-2.5" />
                    ))}

                    {/* Actual days */}
                    {Array.from({ length: totalDays }).map((_, idx) => {
                      const dayNumber = idx + 1;
                      const isSelected = selectedDay === dayNumber;
                      // Static styling logic to highlight nice available booking states
                      // Let's say all Sundays (day % 7 === 5 or so) are closed or highlighted
                      const isSunday = (dayNumber + startOffset - 1) % 7 === 0;

                      return (
                        <button
                          key={dayNumber}
                          id={`btn-calendar-day-${dayNumber}`}
                          disabled={isSunday}
                          onClick={() => handleDayClick(dayNumber)}
                          className={`py-2 text-[11px] font-mono rounded-full flex items-center justify-center mx-auto h-7 w-7 transition-all duration-300 ${
                            isSunday
                              ? "text-brand-taupe/20 cursor-not-allowed line-through"
                              : isSelected
                              ? "bg-brand-pink text-brand-espresso font-bold shadow-md"
                              : "text-brand-espresso hover:bg-brand-stone hover:text-brand-pink cursor-pointer"
                          }`}
                        >
                          {dayNumber}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* TIME SLOT SELECTION CHIPS */}
              <div className="space-y-2">
                <label className="block font-serif text-sm font-medium uppercase tracking-wider text-brand-espresso">
                  3. Select Appointment Time
                </label>
                <div className="flex flex-wrap gap-2 pt-1">
                  {timeSlots.map((time, idx) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        key={idx}
                        id={`btn-time-slot-${idx}`}
                        onClick={() => handleTimeSelect(time)}
                        className={`px-4 py-2.5 rounded text-[10px] font-mono uppercase tracking-wider border transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? "bg-brand-pink text-brand-espresso border-brand-pink shadow"
                            : "bg-brand-cream text-brand-espresso border-brand-gold/20 hover:border-brand-pink hover:text-brand-pink"
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SUMMARY & SECURE DEPOSIT CTA */}
              <div className="border-t border-brand-gold/15 pt-5 space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <div className="space-y-0.5">
                    <p className="font-sans text-[10px] uppercase tracking-wider text-brand-taupe">Selected Appointment</p>
                    <p className="font-serif text-sm font-medium text-brand-espresso leading-none">
                      Friday, July {selectedDay} @ {selectedTime}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-sans text-[10px] uppercase tracking-wider text-brand-taupe">Deposit Due Today</p>
                    <p className="font-serif text-lg font-bold text-brand-espresso leading-none">
                      ${selectedService.deposit}
                    </p>
                  </div>
                </div>

                <button
                  id="btn-secure-with-deposit"
                  onClick={handleSecureWithDeposit}
                  className="w-full flex items-center justify-center space-x-2.5 py-4 rounded-md bg-brand-pink text-brand-espresso hover:bg-brand-pink-dark transition duration-300 shadow-xl cursor-pointer"
                >
                  <ShieldCheck className="h-4.5 w-4.5 text-brand-gold animate-pulse" />
                  <span className="font-sans text-xs uppercase tracking-[0.25em] font-semibold">
                    Secure with ${selectedService.deposit} Deposit
                  </span>
                </button>

                <p className="font-sans text-[10px] text-brand-taupe/80 text-center leading-relaxed">
                  Your deposit is secured via encrypted end-to-end payment gateway. Remaining balance of <strong>${selectedService.price - selectedService.deposit}</strong> due at the end of your session in salon. Refundable up to 24 hours prior.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
