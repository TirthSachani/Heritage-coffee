'use client';

import { AnimatedSection, AnimatedElement } from '@/components/Animations';

export default function Menu() {
  const breakfast = [
    { title: "Heritage Sourdough Toast", price: "£6.50", desc: "Cultured butter, house-made seasonal preserves or local honey. Baked fresh daily by our local artisan partner." },
    { title: "Wild Mushroom & Truffle", price: "£14.00", desc: "Pan-roasted seasonal woodland mushrooms, garlic thyme butter, soft poached duck egg on toasted brioche." },
    { title: "The Botanist's Bowl", price: "£11.50", desc: "Coconut milk soaked chia, organic oats, seasonal orchard compote, toasted macadamias, and edible flora." },
    { title: "Smoked Salmon Royale", price: "£15.50", desc: "Severn & Wye smoked salmon, wilted spinach, poached farm eggs, yuzu hollandaise on a toasted English muffin." }
  ];

  const lunch = [
    { title: "Burrata & Heirloom Tomato", price: "£13.50", desc: "Fresh puglian burrata, heritage tomatoes, basil oil, balsamic pearls, toasted pine nuts, focaccia crostini." },
    { title: "Wagyu Beef Tartine", price: "£18.00", desc: "Thinly sliced cured wagyu, horseradish crème fraîche, pickled shallots, watercress on dark rye." },
    { title: "Market Fish en Papillote", price: "£22.00", desc: "Daily catch baked in parchment with julienne vegetables, lemon verbena, white wine, and new potatoes." },
    { title: "Roasted Cauliflower Steak", price: "£16.50", desc: "Spiced cauliflower, romesco sauce, toasted almonds, pomegranate seeds, fresh coriander. (VG)" }
  ];

  return (
    <div className="flex flex-col gap-0 pb-24">
      <AnimatedSection className="max-w-4xl mx-auto px-6 py-20 text-center space-y-6">
        <AnimatedElement>
          <h1 className="font-display text-5xl md:text-7xl">Curated Offerings</h1>
        </AnimatedElement>
        <AnimatedElement>
          <p className="font-sans text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A celebration of seasonal British produce, thoughtfully prepared with modern sensibility and artisanal warmth.
          </p>
        </AnimatedElement>
      </AnimatedSection>

      {/* Breakfast */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 py-16">
        <AnimatedElement className="flex justify-center items-center gap-4 mb-16">
          <span className="text-[var(--color-harvest-gold)]">✦</span>
          <h2 className="font-mono text-sm tracking-[0.2em] font-medium uppercase text-gray-500">Breakfast & Brunch</h2>
          <span className="text-[var(--color-harvest-gold)]">✦</span>
        </AnimatedElement>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <AnimatedElement className="grid grid-cols-2 gap-4">
            <div className="col-span-2 h-[400px] rounded-[var(--radius-md)] overflow-hidden shadow-ambient">
              <img src="https://images.unsplash.com/photo-1707715166604-ba1d028a1b4e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGZvb2QlMjBpdGVtcyUyMGRpc2hlc3xlbnwwfHwwfHx8MA%3D%3D" alt="Avocado Toast" className="w-full h-full object-cover" />
            </div>
            <div className="h-[300px] rounded-[var(--radius-md)] overflow-hidden shadow-ambient">
              <img src="https://images.unsplash.com/photo-1560055932-927be486d086?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2FmZSUyMGZvb2QlMjBpdGVtcyUyMGRpc2hlc3xlbnwwfHwwfHx8MA%3D%3D" alt="Croissant" className="w-full h-full object-cover" />
            </div>
            <div className="h-[300px] rounded-[var(--radius-md)] overflow-hidden shadow-ambient">
              <img src="https://plus.unsplash.com/premium_photo-1674106347537-f0b19d647413?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fGNhZmUlMjBmb29kJTIwaXRlbXMlMjBkaXNoZXN8ZW58MHx8MHx8fDA%3D" alt="Oatmeal" className="w-full h-full object-cover" />
            </div>
          </AnimatedElement>

          <div className="space-y-10">
            {breakfast.map((item, idx) => (
              <AnimatedElement key={idx} className="border-b border-[var(--color-border-soft)] pb-8 last:border-0 last:pb-0">
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-display text-xl font-medium">{item.title}</h3>
                  <div className="flex-1 border-b border-dotted border-gray-300 mx-4 relative top-[-6px]"></div>
                  <span className="font-mono font-medium text-[var(--color-accent)]">{item.price}</span>
                </div>
                <p className="font-sans text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Lunch */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 py-24">
        <AnimatedElement className="flex justify-center items-center gap-4 mb-16">
          <span className="text-[var(--color-harvest-gold)]">✦</span>
          <h2 className="font-mono text-sm tracking-[0.2em] font-medium uppercase text-gray-500">Seasonal Lunch</h2>
          <span className="text-[var(--color-harvest-gold)]">✦</span>
        </AnimatedElement>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-10 order-2 lg:order-1">
            {lunch.map((item, idx) => (
              <AnimatedElement key={idx} className="border-b border-[var(--color-border-soft)] pb-8 last:border-0 last:pb-0">
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-display text-xl font-medium">{item.title}</h3>
                  <div className="flex-1 border-b border-dotted border-gray-300 mx-4 relative top-[-6px]"></div>
                  <span className="font-mono font-medium text-[var(--color-accent)]">{item.price}</span>
                </div>
                <p className="font-sans text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </AnimatedElement>
            ))}
          </div>

          <AnimatedElement className="order-1 lg:order-2 h-[700px] w-full rounded-[var(--radius-md)] overflow-hidden shadow-ambient">
            <img src="https://images.unsplash.com/photo-1693125588128-148b01954309?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNhZmUlMjBmb29kJTIwaXRlbXMlMjBkaXNoZXN8ZW58MHwxfDB8fHww" alt="Lunch Dish" className="w-full h-full object-cover" />
          </AnimatedElement>
        </div>
      </AnimatedSection>
    </div>
  );
}
