export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary-bg)] text-[var(--color-dark-espresso)] py-12 px-6 border-t border-[var(--color-border-soft)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        
        {/* Left: Logo */}
        <div className="flex-shrink-0">
          <h2 className="font-display text-xl font-medium tracking-wide">
            Heritage Cafe
          </h2>
        </div>

        {/* Center: Links */}
        <div className="flex flex-col space-y-2 text-[11px] font-mono uppercase tracking-widest text-gray-600">
          <p>Opening Hours: Mon-Sun 8am-10pm</p>
          <p className="cursor-pointer hover:text-black transition-colors">Delivery Policy</p>
          <p className="cursor-pointer hover:text-black transition-colors">Instagram</p>
          <p className="cursor-pointer hover:text-black transition-colors">Facebook</p>
        </div>

        {/* Right: Copyright */}
        <div className="flex-shrink-0 text-[11px] font-mono uppercase tracking-widest text-gray-500">
          © 2026 Heritage Cafe. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
