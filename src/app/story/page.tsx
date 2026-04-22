'use client';

import { AnimatedSection, AnimatedElement } from '@/components/Animations';
import Link from 'next/link';

export default function Story() {
  return (
    <div className="flex flex-col gap-0 pb-24">
      {/* Hero */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <AnimatedElement className="mb-4">
            <p className="font-sans text-sm text-gray-500 uppercase tracking-widest">Home • Our Story</p>
          </AnimatedElement>
          <AnimatedElement>
            <h1 className="font-display text-5xl md:text-7xl lg:text-[84px] leading-[1.1] text-[var(--color-primary)] text-[#3b1c61]">
              A little<br/>corner of<br/>calm — in<br/>the middle of<br/>everything.
            </h1>
          </AnimatedElement>
        </div>
        <AnimatedElement className="relative h-[600px] w-full rounded-[var(--radius-lg)] overflow-hidden shadow-ambient">
          <img 
            src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800" 
            alt="Barista" 
            className="object-cover w-full h-full"
          />
        </AnimatedElement>
      </AnimatedSection>

      {/* History */}
      <AnimatedSection className="bg-[var(--color-secondary-bg)] py-24 px-6 border-y border-[var(--color-border-soft)]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <AnimatedElement className="relative h-[500px] w-full rounded-[var(--radius-md)] overflow-hidden shadow-ambient">
            <img 
              src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800" 
              alt="Flat White" 
              className="object-cover w-full h-full"
            />
          </AnimatedElement>
          <div className="space-y-6">
            <AnimatedElement>
              <h2 className="font-display text-4xl md:text-5xl">It Started With a Dream & a Flat White.</h2>
            </AnimatedElement>
            <AnimatedElement>
              <p className="font-sans text-gray-600 leading-relaxed">
                Every great endeavor begins with a singular moment of clarity. For us, it wasn't a grand revelation, but the quiet satisfaction found at the bottom of a perfectly-pulled espresso. We set out to create a space that honored the slow, deliberate craft of traditional coffee-making while offering a sanctuary from the relentless pace of modern city life.
              </p>
            </AnimatedElement>
          </div>
        </div>
      </AnimatedSection>

      {/* Philosophy */}
      <AnimatedSection className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6 order-2 md:order-1">
          <AnimatedElement>
            <h2 className="font-display text-4xl md:text-5xl">Our Coffee Philosophy.</h2>
          </AnimatedElement>
          <AnimatedElement>
            <p className="font-sans text-gray-600 leading-relaxed">
              We believe that coffee is a dialogue between the farmer, the roaster, and the barista. Our beans are sourced exclusively from single-estate farms that prioritize ethical labor practices and ecological harmony. We roast locally in small batches to ensure that every cup we serve is a true reflection of its origin—complex, balanced, and unapologetically pure.
            </p>
          </AnimatedElement>
        </div>
        <AnimatedElement className="order-1 md:order-2 relative h-[500px] w-full rounded-[var(--radius-md)] overflow-hidden shadow-ambient">
          <img 
            src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=800" 
            alt="Coffee Beans" 
            className="object-cover w-full h-full"
          />
        </AnimatedElement>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection className="bg-[var(--color-secondary-bg)] py-32 px-6 text-center border-t border-[var(--color-border-soft)]">
        <AnimatedElement className="space-y-8">
          <h2 className="font-display text-5xl md:text-7xl tracking-tight">Come Say Hello.</h2>
          <p className="font-sans text-gray-600">Experience the craft firsthand. We'd love to pour you a cup.</p>
          <div className="flex justify-center gap-4 pt-4">
            <Link href="/menu" className="bg-[#3b1c61] hover:bg-[#2b1445] text-white px-8 py-3 rounded-[var(--radius-sm)] text-sm font-medium transition-colors">
              View Our Menu
            </Link>
            <Link href="/book" className="bg-transparent border border-[var(--color-border-soft)] hover:bg-white text-[var(--color-dark-espresso)] px-8 py-3 rounded-[var(--radius-sm)] text-sm font-medium transition-colors">
              Find Us
            </Link>
          </div>
        </AnimatedElement>
      </AnimatedSection>
    </div>
  );
}
