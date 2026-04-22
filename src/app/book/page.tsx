'use client';

import { AnimatedSection, AnimatedElement } from '@/components/Animations';

export default function Book() {
  return (
    <div className="flex flex-col gap-0 pb-24">
      {/* Hero */}
      <AnimatedSection className="relative h-[400px] w-full flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1600" alt="Cafe Tables" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-20 text-center space-y-4 pt-10">
          <AnimatedElement>
            <p className="font-mono text-xs tracking-[0.2em] uppercase">Home › Book a Table</p>
          </AnimatedElement>
          <AnimatedElement>
            <h1 className="font-display text-5xl md:text-7xl lg:text-[84px] drop-shadow-xl text-white">Reserve Your Spot.</h1>
          </AnimatedElement>
          <AnimatedElement>
            <p className="font-sans max-w-lg mx-auto text-white/90">
              Whether it's a quick catch-up or a lazy weekend brunch — we'll have your table waiting.
            </p>
          </AnimatedElement>
        </div>
      </AnimatedSection>

      {/* Booking Form */}
      <AnimatedSection className="max-w-3xl mx-auto px-6 py-20 -mt-14 relative z-30">
        <AnimatedElement className="bg-white rounded-[var(--radius-md)] shadow-ambient border border-[var(--color-border-soft)] p-8 md:p-12">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={e => e.preventDefault()}>
            <div className="space-y-2">
              <label className="font-mono text-[11px] uppercase tracking-wider text-gray-500">Full Name</label>
              <input type="text" placeholder="Jane Doe" className="w-full bg-[var(--color-secondary-bg)] border border-[var(--color-border-soft)] rounded-[var(--radius-sm)] p-3 font-sans text-sm focus:outline-none focus:border-[var(--color-burnt-sienna)]" />
            </div>
            <div className="space-y-2">
              <label className="font-mono text-[11px] uppercase tracking-wider text-gray-500">Email Address</label>
              <input type="email" placeholder="jane@example.com" className="w-full bg-[var(--color-secondary-bg)] border border-[var(--color-border-soft)] rounded-[var(--radius-sm)] p-3 font-sans text-sm focus:outline-none focus:border-[var(--color-burnt-sienna)]" />
            </div>
            <div className="space-y-2">
              <label className="font-mono text-[11px] uppercase tracking-wider text-gray-500">Phone Number</label>
              <input type="tel" placeholder="07700 900000" className="w-full bg-[var(--color-secondary-bg)] border border-[var(--color-border-soft)] rounded-[var(--radius-sm)] p-3 font-sans text-sm focus:outline-none focus:border-[var(--color-burnt-sienna)]" />
            </div>
            <div className="space-y-2">
              <label className="font-mono text-[11px] uppercase tracking-wider text-gray-500">Guests</label>
              <select className="w-full bg-[var(--color-secondary-bg)] border border-[var(--color-border-soft)] rounded-[var(--radius-sm)] p-3 font-sans text-sm focus:outline-none focus:border-[var(--color-burnt-sienna)]">
                <option>1 Person</option>
                <option>2 People</option>
                <option>3 People</option>
                <option>4 People</option>
                <option>5+ People (Call us)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="font-mono text-[11px] uppercase tracking-wider text-gray-500">Date</label>
              <input type="date" className="w-full bg-[var(--color-secondary-bg)] border border-[var(--color-border-soft)] rounded-[var(--radius-sm)] p-3 font-sans text-sm focus:outline-none focus:border-[var(--color-burnt-sienna)]" />
            </div>
            <div className="space-y-2">
              <label className="font-mono text-[11px] uppercase tracking-wider text-gray-500">Time</label>
              <select className="w-full bg-[var(--color-secondary-bg)] border border-[var(--color-border-soft)] rounded-[var(--radius-sm)] p-3 font-sans text-sm focus:outline-none focus:border-[var(--color-burnt-sienna)]">
                <option>09:00 AM</option>
                <option>10:00 AM</option>
                <option>11:00 AM</option>
                <option>12:00 PM</option>
                <option>13:00 PM</option>
              </select>
            </div>
            <div className="col-span-1 md:col-span-2 space-y-2">
              <label className="font-mono text-[11px] uppercase tracking-wider text-gray-500">Special Requests (Optional)</label>
              <textarea placeholder="Dietary requirements, highchair needed, etc." rows={3} className="w-full bg-[var(--color-secondary-bg)] border border-[var(--color-border-soft)] rounded-[var(--radius-sm)] p-3 font-sans text-sm focus:outline-none focus:border-[var(--color-burnt-sienna)]"></textarea>
            </div>
            <div className="col-span-1 md:col-span-2 pt-4">
              <button className="w-full bg-[var(--color-burnt-sienna)] hover:bg-[var(--color-accent-hover)] text-white py-4 rounded-[var(--radius-sm)] text-sm font-medium tracking-wide transition-colors">
                CONFIRM RESERVATION
              </button>
            </div>
          </form>
          <div className="mt-8 text-center border-t border-[var(--color-border-soft)] pt-8">
            <p className="font-sans text-sm text-gray-500">
              📞 Prefer to call? Ring us on 028 XXXX XXXX - We're happy to help.
            </p>
            <div className="mt-4 bg-[var(--color-secondary-bg)] p-4 rounded-sm text-xs font-sans text-gray-600 inline-block border border-purple-100">
              We kindly ask for 24 hours notice for cancellations. Tables are held for 15 minutes past your booking time.
            </div>
          </div>
        </AnimatedElement>
      </AnimatedSection>
    </div>
  );
}
