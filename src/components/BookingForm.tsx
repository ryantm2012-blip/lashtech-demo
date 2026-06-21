import React, { useState, useEffect } from 'react';
import { SERVICES } from '../data';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2, Copy, Sparkles } from 'lucide-react';

interface BookingFormProps {
  selectedServiceId: string;
  onClearSelectedService: () => void;
}

export default function BookingForm({ selectedServiceId, onClearSelectedService }: BookingFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');
  const [copiedId, setCopiedId] = useState(false);

  // Sync pre-selected service from parent cards
  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
    }
  }, [selectedServiceId]);

  // Generate a random booking confirmation ID
  const generateId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'LLL-';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !email || !serviceId || !date || !time) {
      return;
    }

    setBookingId(generateId());
    setIsSubmitted(true);
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(bookingId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setServiceId('');
    setDate('');
    setTime('');
    setNotes('');
    setIsSubmitted(false);
    onClearSelectedService();
  };

  const getSelectedServiceDetails = () => {
    return SERVICES.find(s => s.id === serviceId);
  };

  // Get tomorrow's date string for min date boundary
  const getTomorrowString = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <section id="booking" className="py-24 bg-cream-55 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-blush-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-gold-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (shown only when not submitted) */}
        {!isSubmitted && (
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="font-sans text-xs uppercase tracking-widest text-gold-600 font-semibold bg-blush-100 px-3 py-1 rounded-full inline-flex items-center space-x-1.5">
              <Sparkles className="h-3 w-3" />
              <span>Easy Instant Booking</span>
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-charcoal-400">
              Schedule Your Beauty Experience
            </h2>
            <p className="font-sans text-xs text-charcoal-50 font-light max-w-sm mx-auto">
              Secure your specialized lash bed slot directly. No upfront deposits required. Receive instant text confirmation.
            </p>
          </div>
        )}

        {/* Dynamic content */}
        {isSubmitted ? (
          /* Submission Receipt / High-End Voucher */
          <div className="bg-white border border-gold-300 rounded-3xl p-8 sm:p-14 shadow-2xl flex flex-col items-center text-center space-y-8 max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center text-gold-600 animate-pulse">
              <CheckCircle2 className="h-10 w-10" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-3xl font-light text-charcoal-400">
                Appointment Scheduled!
              </h3>
              <p className="font-sans text-[#5C504D] text-xs font-light">
                Thank you, <strong className="text-charcoal-300 font-semibold">{fullName}</strong>. Your luxury treatment bed has been curated and reserved.
              </p>
            </div>

            {/* Simulated Voucher Ticket layout */}
            <div className="w-full bg-[#FAF6EE] border border-blush-200 rounded-2xl p-6 text-left space-y-4 text-xs font-sans text-charcoal-100 divide-y divide-blush-105-0">
              {/* Receipt Header */}
              <div className="pb-3 flex justify-between items-center text-[10px] font-semibold text-gold-600 uppercase tracking-widest">
                <span>Luxe Appointment Pass</span>
                <span>ID: {bookingId}</span>
              </div>

              {/* Service block */}
              <div className="py-3 flex justify-between items-center">
                <div>
                  <h4 className="font-serif text-base font-medium text-charcoal-300">
                    {getSelectedServiceDetails()?.name}
                  </h4>
                  <p className="font-light text-charcoal-50 mt-0.5">
                    Estimated duration: {getSelectedServiceDetails()?.duration}
                  </p>
                </div>
                <span className="font-serif text-lg font-bold text-gold-600">
                  R{getSelectedServiceDetails()?.price}
                </span>
              </div>

              {/* Date & Time block */}
              <div className="py-3 grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gold-500" />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-charcoal-50 tracking-wider block">Date</span>
                    <span className="font-medium text-charcoal-400">{date}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gold-500" />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-charcoal-50 tracking-wider block">Time Slot</span>
                    <span className="font-medium text-charcoal-400">{time}</span>
                  </div>
                </div>
              </div>

              {/* Client Info block */}
              <div className="py-3 space-y-1.5 font-light">
                <p>
                  <strong className="font-medium">Phone:</strong> {phone}
                </p>
                <p>
                  <strong className="font-medium">Email:</strong> {email}
                </p>
                {notes && (
                  <p className="italic text-charcoal-50 bg-white p-3 rounded-lg border border-blush-50 mt-2">
                    "Style Requests: {notes}"
                  </p>
                )}
              </div>

              {/* Salon info */}
              <div className="pt-3 text-[10px] text-charcoal-50 space-y-1 font-light leading-snug">
                <p className="font-semibold uppercase text-gold-600">Studio Location:</p>
                <p>45 Beauty Avenue, Cape Town, South Africa</p>
                <p>Please arrive 10 minutes prior to complete your skin consultation forms.</p>
              </div>
            </div>

            {/* Voucher interactive triggers */}
            <div className="flex flex-wrap gap-4 w-full justify-center">
              <button
                onClick={handleCopyId}
                className="bg-[#FAF6EE] hover:bg-blush-200 text-charcoal-300 border border-blush-200 text-xs font-semibold uppercase tracking-widest px-6 py-3.5 rounded-full transition-all duration-300 flex items-center space-x-2 cursor-pointer"
              >
                <Copy className="h-4 w-4 text-gold-500" />
                <span>{copiedId ? 'Copied Pass!' : 'Copy Booking ID'}</span>
              </button>

              <button
                onClick={handleReset}
                className="bg-charcoal-300 hover:bg-gold-500 text-cream-50 text-xs font-semibold uppercase tracking-widest px-8 py-3.5 rounded-full shadow-md transition-all duration-300 cursor-pointer"
              >
                Book Another Event
              </button>
            </div>
          </div>
        ) : (
          /* Native Interactive Form */
          <div className="bg-white border border-blush-100 rounded-3xl p-8 sm:p-12 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Service Dropdown Selector (takes visual priority) */}
              <div className="space-y-2">
                <label className="block text-xs uppercase font-semibold text-[#5C504D] tracking-widest">
                  Select Beauty Treatment *
                </label>
                <div className="relative">
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    required
                    className="w-full bg-cream-50/50 border border-blush-200 text-charcoal-300 rounded-xl px-4 py-3.5 text-sm uppercase tracking-widest transition-all focus:border-gold-400 focus:bg-white focus:ring-1 focus:ring-gold-300 outline-none pointer-events-auto cursor-pointer"
                  >
                    <option value="" disabled className="text-charcoal-50">-- Choose Treatment Set --</option>
                    
                    <optgroup label="Bespoke Extensions" className="bg-white">
                      {SERVICES.filter(s => s.category === 'extensions').map(s => (
                        <option key={s.id} value={s.id}>{s.name} — R{s.price}</option>
                      ))}
                    </optgroup>

                    <optgroup label="Lash Infills" className="bg-white">
                      {SERVICES.filter(s => s.category === 'infills').map(s => (
                        <option key={s.id} value={s.id}>{s.name} — R{s.price}</option>
                      ))}
                    </optgroup>

                    <optgroup label="Safe Removal" className="bg-white">
                      {SERVICES.filter(s => s.category === 'removal').map(s => (
                        <option key={s.id} value={s.id}>{s.name} — R{s.price}</option>
                      ))}
                    </optgroup>

                    <optgroup label="Lash Lifts & Tints" className="bg-white">
                      {SERVICES.filter(s => s.category === 'lift').map(s => (
                        <option key={s.id} value={s.id}>{s.name} — R{s.price}</option>
                      ))}
                    </optgroup>

                    <optgroup label="Brow Artistry" className="bg-white">
                      {SERVICES.filter(s => s.category === 'brows').map(s => (
                        <option key={s.id} value={s.id}>{s.name} — R{s.price}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              </div>

              {/* Personal Details Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="block text-xs uppercase font-semibold text-[#5C504D] tracking-widest">
                    Your Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gold-400" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      placeholder="e.g. Jessica Malan"
                      className="w-full bg-cream-50/50 border border-blush-200 text-charcoal-300 rounded-xl pl-12 pr-4 py-3 text-sm focus:border-gold-400 focus:bg-white outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label className="block text-xs uppercase font-semibold text-[#5C504D] tracking-widest">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gold-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      placeholder="e.g. +27 71 345 6789"
                      className="w-full bg-cream-50/50 border border-blush-200 text-charcoal-300 rounded-xl pl-12 pr-4 py-3 text-sm focus:border-gold-400 focus:bg-white outline-none transition-all"
                    />
                  </div>
                </div>

              </div>

              {/* Email and Date Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Email Address */}
                <div className="space-y-2">
                  <label className="block text-xs uppercase font-semibold text-[#5C504D] tracking-widest">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gold-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="e.g. amanda.l@gmail.com"
                      className="w-full bg-cream-50/50 border border-blush-200 text-charcoal-300 rounded-xl pl-12 pr-4 py-3 text-sm focus:border-gold-400 focus:bg-white outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Preferred Date */}
                <div className="space-y-2">
                  <label className="block text-xs uppercase font-semibold text-[#5C504D] tracking-widest">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gold-400 pointer-events-none" />
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      min={getTomorrowString()}
                      className="w-full bg-cream-50/50 border border-blush-200 text-charcoal-300 rounded-xl pl-12 pr-4 py-3 text-sm focus:border-gold-400 focus:bg-white outline-none transition-all pointer-events-auto cursor-pointer"
                    />
                  </div>
                </div>

              </div>

              {/* Custom Time Slot Selector */}
              <div className="space-y-3">
                <label className="block text-xs uppercase font-semibold text-[#5C504D] tracking-widest">
                  Preferred Time Slot *
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`text-center py-2.5 rounded-lg text-xs font-semibold transition-all pointer-events-auto cursor-pointer border ${
                        time === slot
                          ? 'bg-gold-500 border-gold-500 text-white shadow-sm'
                          : 'bg-cream-50/50 border-blush-200 text-charcoal-300 hover:bg-blush-101 hover:border-gold-300'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Lash preference note text area */}
              <div className="space-y-2">
                <label className="block text-xs uppercase font-semibold text-[#5C504D] tracking-widest">
                  Notes / Eyelash Style Preference (Optional)
                </label>
                <div className="relative">
                  <FileText className="absolute left-4 top-4 h-4 w-4 text-gold-400" />
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    placeholder="e.g. I prefer the Wispy Fox Eye look with an extreme cat-eye curl, maximum 13mm lengths."
                    className="w-full bg-cream-50/50 border border-blush-200 text-charcoal-300 rounded-xl pl-12 pr-4 py-3.5 text-sm focus:border-gold-400 focus:bg-white outline-none transition-all resize-none"
                  />
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full text-center bg-charcoal-300 hover:bg-gold-500 text-cream-50 font-sans text-xs uppercase tracking-widest font-bold py-4.5 rounded-full transition-all duration-300 shadow-md cursor-pointer hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Book Appointment Now
              </button>

            </form>
          </div>
        )}

      </div>
    </section>
  );
}
