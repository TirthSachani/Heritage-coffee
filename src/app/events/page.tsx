'use client';

import { AnimatedSection, AnimatedElement } from '@/components/Animations';

export default function Events() {
  const events = [
    { type: 'LIMITED SPACE', date: 'SAT 24 JUNE • 10:00AM', title: 'Coffee Cupping Session', desc: 'Taste & compare 8 single origins from our new seasonal roast selection.', img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800', buttonLabel: 'Book Your Spot →', buttonStyle: 'primary' },
    { type: 'MEMBERS ONLY', date: 'SUN 25 JUNE • 2:00PM', title: 'Latte Art Masterclass', desc: 'Learn the techniques behind the perfect pour with our head barista.', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800', buttonLabel: 'Join Waitlist →', buttonStyle: 'secondary' },
    { type: 'FREE EVENT', date: 'THU 20 JULY • 7:00PM', title: 'Seasonal Menu Launch Evening', desc: 'First look at autumn menu items and complimentary tasting portions.', img: 'https://images.unsplash.com/photo-1759358342213-835876f810ad?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', buttonLabel: 'RSVP Here →', buttonStyle: 'primary' },
    { type: 'FREE EVENT', date: 'SAT 18 JULY • 11:00AM', title: 'Belfast Makers Market', desc: 'Local artisans pop-up in the cafe featuring ceramics, prints, and baked goods.', img: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80&w=800', buttonLabel: 'View Vendors →', buttonStyle: 'secondary' }
  ];

  return (
    <div className="flex flex-col gap-0 pb-0">
      {/* Hero */}
      <AnimatedSection className="relative h-[600px] w-full flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=1600" alt="Cafe Community" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-20 text-center space-y-6 pt-16">
          <AnimatedElement>
            <h1 className="font-display text-5xl md:text-7xl lg:text-[84px] drop-shadow-xl text-white">More Than Coffee.</h1>
          </AnimatedElement>
          <AnimatedElement>
            <div className="inline-block bg-white/90 text-[var(--color-dark-espresso)] px-6 py-3 font-sans text-sm backdrop-blur-sm">
              Workshops, tasting sessions, pop-ups & community gatherings.
            </div>
          </AnimatedElement>
        </div>
      </AnimatedSection>

      {/* Events List */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 py-24">
        <AnimatedElement className="mb-12">
          <h2 className="font-display text-3xl md:text-4xl">Upcoming Events</h2>
        </AnimatedElement>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event, idx) => (
            <AnimatedElement key={idx} className="flex flex-col sm:flex-row gap-6 bg-white border border-[var(--color-border-soft)] p-4 hover:shadow-ambient transition-shadow">
              <div className="w-full sm:w-56 h-48 sm:h-auto min-h-[192px] relative overflow-hidden flex-shrink-0">
                <span className="absolute top-2 left-2 z-10 bg-white/90 backdrop-blur-sm text-[9px] font-mono font-bold tracking-wider px-2 py-1 uppercase">
                  {event.type}
                </span>
                <img src={event.img} alt={event.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-center py-2 pr-4 w-full">
                <p className="font-mono text-[10px] text-gray-500 tracking-widest mb-2 uppercase">{event.date}</p>
                <h3 className="font-display text-xl md:text-2xl font-medium mb-3">{event.title}</h3>
                <p className="font-sans text-[13px] text-gray-600 mb-6 max-w-sm leading-relaxed">{event.desc}</p>
                <div className="mt-auto">
                  <button className={`px-4 py-2 font-mono text-[10px] uppercase tracking-wider transition-colors ${event.buttonStyle === 'primary'
                    ? 'bg-[#8c6721] hover:bg-[#6b4e18] text-white border border-[#8c6721]'
                    : 'bg-white hover:bg-gray-50 text-gray-800 border border-gray-300'
                    }`}>
                    {event.buttonLabel}
                  </button>
                </div>
              </div>
            </AnimatedElement>
          ))}
        </div>
      </AnimatedSection>

      {/* Belfast Food Bank Section */}
      <AnimatedSection className="bg-[var(--color-secondary-bg)] py-24 px-6 border-y border-[var(--color-border-soft)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <AnimatedElement>
              <p className="font-sans text-sm text-[var(--color-harvest-gold)] italic mb-2 tracking-wide font-medium">Our Charity Partner</p>
              <h2 className="font-display text-4xl md:text-5xl">Belfast Food Bank</h2>
            </AnimatedElement>
            <AnimatedElement>
              <p className="font-sans text-gray-600 leading-relaxed max-w-md">
                We believe in giving back to the community that supports us. A percentage of every coffee sold goes directly to helping families in need across our city.
              </p>
            </AnimatedElement>
            <AnimatedElement className="bg-white p-6 max-w-xs border border-[var(--color-border-soft)] flex items-center justify-between shadow-ambient">
              <div>
                <p className="font-display text-3xl font-medium text-[#8c6721]">£12,400</p>
                <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mt-1">Raised in 2024</p>
              </div>
              <div className="text-[var(--color-secondary-bg)] w-12 pt-2">
                {/* Custom handshake/heart svg representation */}
                <svg viewBox="0 0 24 24" fill="currentColor" className="opacity-50">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
            </AnimatedElement>
          </div>
          <AnimatedElement className="relative h-[600px] w-full overflow-hidden shadow-ambient">
            <img
              src="https://images.unsplash.com/photo-1682219179121-36821753748d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FmZSUyMEZvb2QlMjBCYW5rfGVufDB8MXwwfHx8MA%3D%3D"
              alt="Community Food Bank"
              className="object-cover w-full h-full"
            />
          </AnimatedElement>
        </div>
      </AnimatedSection>

      {/* Moments from our community */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 py-24 pb-32">
        <AnimatedElement className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl inline-flex items-center gap-4">
            Moments from our community <span className="text-[var(--color-harvest-gold)] text-3xl">✦</span>
          </h2>
        </AnimatedElement>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Tall Image */}
          <AnimatedElement className="md:col-span-1 h-[600px]">
            <img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=800" alt="Cafe guests" className="w-full h-full object-cover rounded-sm shadow-sm" />
          </AnimatedElement>

          {/* Middle Stacked Images */}
          <div className="md:col-span-1 flex flex-col gap-6 h-[600px]">
            <AnimatedElement className="flex-1">
              <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800" alt="Coffee cheers" className="w-full h-full object-cover rounded-sm shadow-sm" />
            </AnimatedElement>
            <AnimatedElement className="flex-1">
              {/* <img src="https://plus.unsplash.com/premium_photo-1664191866103-4f6181609c90?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D" alt="Pastries" className="w-full h-full object-cover rounded-sm shadow-sm" /> */}
            </AnimatedElement>
          </div>

          {/* Right Tall Image */}
          <AnimatedElement className="md:col-span-1 h-[600px]">
            <img src="https://plus.unsplash.com/premium_photo-1664191866501-5e7ad9f07a1a?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Workshop table" className="w-full h-full object-cover rounded-sm shadow-sm" />
          </AnimatedElement>
        </div>
      </AnimatedSection>
    </div>
  );
}
