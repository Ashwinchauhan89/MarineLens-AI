'use client';

import React, { useState, useEffect } from 'react';
import { X, Calendar, Users, Compass, Phone, Send, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTour?: string;
}

const TOURS = [
  'Open Ocean Safari',
  'Whale Watching Encounter',
  'Shark Snorkeling Tour (Cage-Free)',
  'Mobula Migration & Cetaceans',
  'Scuba Diving in Cabo Pulmo',
  'Whale Watching at Sunset',
  'EXTREME SARDINE RUN (5-Night Expedition)',
  'Custom Private Ocean Charter',
];

export function BookingModal({ isOpen, onClose, defaultTour }: BookingModalProps) {
  const [prevDefaultTour, setPrevDefaultTour] = useState(defaultTour);
  const [selectedTour, setSelectedTour] = useState(defaultTour || TOURS[0]);
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [experience, setExperience] = useState('Snorkeler / Beginner');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (defaultTour !== prevDefaultTour) {
    setPrevDefaultTour(defaultTour);
    if (defaultTour) {
      setSelectedTour(defaultTour);
    }
  }

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      toast.error('Please provide your name and email address.');
      return;
    }
    setSubmitted(true);
    toast.success(`Adventure inquiry sent for ${selectedTour}! Our dive coordinator will reach out within 2 hours.`);
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hello Apex Ocean Divers! I'd like to check availability for ${selectedTour} on ${date || 'upcoming dates'} for ${guests} guests. My name is ${name || 'Ocean Explorer'}.`
    );
    window.open(`https://api.whatsapp.com/send?phone=526242672351&text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#071b2d] border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden text-slate-100 max-h-[90vh] flex flex-col">
        {/* Header with ocean gradient */}
        <div className="relative px-6 py-5 bg-gradient-to-r from-[#02121e] via-[#092c48] to-[#041c30] border-b border-white/10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00C2D1] animate-ping" />
              <span className="text-[11px] font-mono tracking-wider uppercase text-cyan-300">
                Apex Ocean Expeditions
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mt-0.5">Plan Your Ocean Adventure</h3>
            <p className="text-xs text-slate-300">
              Ethical pelagic encounters in Cabo San Lucas & Sea of Cortez
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-white">Inquiry Received!</h4>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Thank you, <strong>{name}</strong>! We have registered your inquiry for <strong>{selectedTour}</strong>. Our dive masters and marine biologists will review tidal & visibility conditions and reply promptly.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-lg"
                >
                  <Phone className="w-4 h-4" />
                  Chat Instantly on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-semibold transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Tour select */}
              <div>
                <label className="block text-xs font-medium text-cyan-300 mb-1">
                  Selected Adventure or Expedition
                </label>
                <div className="relative">
                  <select
                    value={selectedTour}
                    onChange={(e) => setSelectedTour(e.target.value)}
                    className="w-full bg-[#03111d] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
                  >
                    {TOURS.map((t) => (
                      <option key={t} value={t} className="bg-[#071b2d] text-slate-100">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date & Guests row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-[#03111d] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Number of Divers / Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-[#03111d] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={num} className="bg-[#071b2d]">
                        {num} {num === 1 ? 'Guest' : 'Guests (Small Group)'}
                      </option>
                    ))}
                    <option value="Private Charter" className="bg-[#071b2d]">
                      Private Charter (Up to 8)
                    </option>
                  </select>
                </div>
              </div>

              {/* Experience level */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Diving / Water Experience
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full bg-[#03111d] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
                >
                  <option value="First-Timer / Non-Swimmer (Lifejackets provided)">
                    First-Timer / Snorkeler (Comfortable in open water)
                  </option>
                  <option value="Open Water Certified Scuba Diver">
                    Open Water Certified Scuba Diver
                  </option>
                  <option value="Advanced Open Water / Rescue Diver">
                    Advanced Open Water / Rescue Diver
                  </option>
                  <option value="Certified Freediver (AIDA / PADI / Molchanovs)">
                    Certified Freediver (AIDA / PADI / Molchanovs)
                  </option>
                  <option value="Underwater Photographer / Videographer">
                    Underwater Photographer / Videographer
                  </option>
                </select>
              </div>

              {/* Name & Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Captain Alex"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#03111d] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 placeholder:text-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@adventure.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#03111d] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 placeholder:text-slate-600"
                  />
                </div>
              </div>

              {/* Phone & Special requests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    WhatsApp / Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#03111d] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 placeholder:text-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Special Inquiries / Gear Needs
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Wetsuit sizes, GoPro rental"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-[#03111d] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 placeholder:text-slate-600"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#00C2D1] to-[#0284c7] hover:from-[#39d5c8] hover:to-[#0284c7] text-[#071521] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Submit Adventure Reservation
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="w-full sm:w-auto py-3 px-4 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/50 text-[#25D366] font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  title="Chat directly on WhatsApp: +52 624 267 2351"
                >
                  <Phone className="w-4 h-4" />
                  WhatsApp Direct
                </button>
              </div>

              <p className="text-[11px] text-center text-slate-400 pt-1">
                🔒 No immediate deposit required. Free cancellations up to 48 hours prior. Dock C Marina Del Rey, Cabo San Lucas.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
