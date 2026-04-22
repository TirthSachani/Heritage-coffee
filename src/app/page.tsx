'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatedSection, AnimatedElement } from '@/components/Animations';
import { Leaf, Award, Coffee } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-0 pb-24">
      {/* Hero Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 pt-12 lg:pt-24 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <AnimatedElement className="inline-flex items-center rounded-full border border-[var(--color-border-soft)] px-3 py-1 text-xs font-mono tracking-widest text-gray-500 bg-white">
            <span className="mr-2 text-lg leading-none">✦</span> Est. 2018 · Belfast, UK
          </AnimatedElement>

          <AnimatedElement>
            <h1 className="font-display text-5xl md:text-7xl lg:text-[84px] leading-[1.1] tracking-tight">
              Where Every<br />Cup Tells a<br />Story.
            </h1>
          </AnimatedElement>

          <AnimatedElement>
            <p className="font-sans text-lg text-gray-600 max-w-md leading-relaxed">
              Handcrafted coffee, seasonal menus & warm British hospitality — served fresh every morning in the heart of Belfast.
            </p>
          </AnimatedElement>

          <AnimatedElement className="flex flex-wrap gap-4 pt-4">
            <Link href="/menu" className="bg-[var(--color-burnt-sienna)] hover:bg-[var(--color-accent-hover)] text-white px-8 py-3 rounded-[var(--radius-sm)] text-sm font-medium transition-all shadow-ambient hover:shadow-ambient-hover transform hover:-translate-y-1">
              Explore Our Menu
            </Link>
            <Link href="/book" className="bg-transparent border border-[var(--color-border-soft)] hover:bg-white text-[var(--color-dark-espresso)] px-8 py-3 rounded-[var(--radius-sm)] text-sm font-medium transition-colors">
              Book a Table
            </Link>
          </AnimatedElement>
        </div>

        <AnimatedElement className="relative h-[600px] w-full rounded-[var(--radius-lg)] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000"
            alt="Cafe Interior"
            className="object-cover w-full h-full shadow-ambient"
          />
        </AnimatedElement>
      </AnimatedSection>

      {/* Features Banner */}
      <AnimatedSection className="bg-[var(--color-secondary-bg)] py-16 px-6 border-y border-[var(--color-border-soft)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <AnimatedElement className="flex flex-col items-center gap-4">
            <Coffee size={32} className="text-[var(--color-harvest-gold)]" />
            <h3 className="font-display font-semibold text-xl">Specialty Roasts</h3>
          </AnimatedElement>
          <AnimatedElement className="flex flex-col items-center gap-4">
            <Leaf size={32} className="text-[var(--color-sage-green)]" />
            <h3 className="font-display font-semibold text-xl">Seasonal & Local</h3>
          </AnimatedElement>
          <AnimatedElement className="flex flex-col items-center gap-4">
            <Award size={32} className="text-[var(--color-harvest-gold)]" />
            <h3 className="font-display font-semibold text-xl">Rated #1 in the City</h3>
          </AnimatedElement>
        </div>
      </AnimatedSection>

      {/* Signatures */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 py-24">
        <AnimatedElement className="flex justify-between items-end mb-12">
          <h2 className="font-display text-4xl md:text-5xl">Our Signatures</h2>
          <Link href="/menu" className="font-sans text-sm font-medium text-[var(--color-burnt-sienna)] hover:text-[var(--color-accent-hover)] transition-colors inline-flex items-center gap-1">
            View Full Menu <span>→</span>
          </Link>
        </AnimatedElement>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { tag: 'COFFEE', title: 'Heritage Flat White', price: '£4.50', desc: 'Our signature blend with perfectly textured micro-foam.', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800' },
            { tag: 'PASTRY', title: 'Almond Croissant', price: '£3.80', desc: 'Twice-baked with rich frangipane and toasted almonds.', img: 'https://images.unsplash.com/photo-1584813820934-dc6199df0acc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FmZSUyMFNpZ25hdHVyZXMlMjBpdGVtfGVufDB8MXwwfHx8MA%3D%3D  ' },
            { tag: 'COFFEE', title: 'Single Origin Pour Over', price: '£5.00', desc: 'Rotating selection of seasonal single origin beans.', img: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&q=80&w=800' }
          ].map((item, idx) => (
            <AnimatedElement key={idx} className="group bg-white rounded-[var(--radius-md)] border border-[var(--color-border-soft)] overflow-hidden hover:shadow-ambient-hover transition-all duration-300 transform hover:-translate-y-1">
              <div className="h-64 overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
              </div>
              <div className="p-6">
                <span className="inline-block bg-[var(--color-secondary-bg)] px-2 py-1 text-[11px] font-mono tracking-wider text-gray-600 rounded-sm mb-3">
                  {item.tag}
                </span>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-display text-2xl font-medium">{item.title}</h3>
                  <span className="font-mono text-sm font-medium">{item.price}</span>
                </div>
                <p className="font-sans text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </AnimatedElement>
          ))}
        </div>
      </AnimatedSection>

      {/* Testimonials */}
      <AnimatedSection className="bg-[var(--color-secondary-bg)] py-24 px-6 border-y border-[var(--color-border-soft)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { quote: "The best coffee in Belfast, hands down. The atmosphere is perfectly cozy and sophisticated.", author: "Sarah J." },
            { quote: "A hidden gem. Their almond croissants are incredible, and the staff is always welcoming.", author: "Mark T." },
            { quote: "I love working from here. The Wi-Fi is fast, the coffee is strong, and the vibe is perfect.", author: "Emma L." }
          ].map((testimony, idx) => (
            <AnimatedElement key={idx} className="bg-white p-8 rounded-[var(--radius-md)] text-center border border-[var(--color-border-soft)] shadow-sm">
              <div className="flex justify-center gap-1 text-[var(--color-harvest-gold)] mb-6">
                {"★★★★★".split('').map((star, i) => <span key={i}>{star}</span>)}
              </div>
              <p className="font-serif-italic text-xl text-gray-700 leading-relaxed mb-6">"{testimony.quote}"</p>
              <p className="font-mono text-xs tracking-widest text-gray-500 uppercase">- {testimony.author}</p>
            </AnimatedElement>
          ))}
        </div>
      </AnimatedSection>

      {/* Newsletter / CTA */}
      <AnimatedSection className="bg-[var(--color-dark-espresso)] text-[var(--color-primary-bg)] py-24 px-6 text-center">
        <AnimatedElement className="max-w-2xl mx-auto space-y-6">
          <h2 className="font-display text-4xl md:text-5xl">Stay in the loop</h2>
          <p className="font-sans text-gray-400">Subscribe to hear about seasonal specials, events, and news.</p>
          <form className="flex gap-4 max-w-md mx-auto pt-4 relative z-10" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Email address" className="flex-1 bg-transparent border border-gray-600 rounded-[var(--radius-sm)] px-4 py-3 font-sans text-sm focus:outline-none focus:border-[var(--color-harvest-gold)] transition-colors" />
            <button className="bg-[var(--color-harvest-gold)] hover:bg-[#b08e3d] text-[#1c1a17] font-medium px-6 py-3 rounded-[var(--radius-sm)] transition-colors">
              Subscribe
            </button>
          </form>
        </AnimatedElement>
      </AnimatedSection>
    </div>
  );
}
