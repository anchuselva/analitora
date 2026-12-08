import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Demo', href: '#live-demo' },
  { label: 'Workflow', href: '#how-it-works' },
  { label: 'Users', href: '#applications' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function AnalitoraLogo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#hero" className="inline-flex items-center gap-3 group focus:outline-none">
      {/* Sharp Square Architectural Emblem */}
      <div className="relative flex h-9 w-9 items-center justify-center rounded-none border-2 border-[#0F1714] bg-emerald-400 shadow-[3px_3px_0px_#059669] transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="M4 17.5L9.2 7L13.5 13.5L17.2 8.5L20 17.5"
            stroke="#0F1714"
            strokeWidth="2.6"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <rect x="7.5" y="5.5" width="3.4" height="3.4" fill="#059669" />
          <rect x="15.5" y="7" width="3.4" height="3.4" fill="#0F1714" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-base font-extrabold tracking-[0.08em] ${
            dark ? 'text-white' : 'text-[#0F1714]'
          }`}
        >
          ANALITORA
        </span>
        <span
          className={`font-mono-num text-[9px] font-semibold tracking-[0.2em] uppercase mt-1 ${
            dark ? 'text-emerald-400' : 'text-emerald-600'
          }`}
        >
          BI · PLATFORM
        </span>
      </div>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-3 sm:px-6 transition-all duration-300">
      {/* ARCHITECTURAL SQUARE MODULAR GRID NAVBAR */}
      <div
        className={`relative mx-auto max-w-7xl rounded-none border-2 transition-all duration-300 ${
          scrolled
            ? 'border-emerald-400/50 bg-[#0C1210]/95 shadow-[6px_6px_0px_#0F1714] backdrop-blur-xl'
            : 'border-white/20 bg-[#0C1210]/80 shadow-[6px_6px_0px_rgba(16,185,129,0.28)] backdrop-blur-lg'
        }`}
      >
        {/* Architectural 90-degree corner crosshair ticks */}
        <span className="pointer-events-none absolute -top-[3px] -left-[3px] h-2.5 w-2.5 border-t-2 border-l-2 border-emerald-400" aria-hidden="true" />
        <span className="pointer-events-none absolute -top-[3px] -right-[3px] h-2.5 w-2.5 border-t-2 border-r-2 border-emerald-400" aria-hidden="true" />
        <span className="pointer-events-none absolute -bottom-[3px] -left-[3px] h-2.5 w-2.5 border-b-2 border-l-2 border-emerald-400" aria-hidden="true" />
        <span className="pointer-events-none absolute -bottom-[3px] -right-[3px] h-2.5 w-2.5 border-b-2 border-r-2 border-emerald-400" aria-hidden="true" />

        <div className="flex items-stretch justify-between">
          {/* Left Square Brand Cell */}
          <div className="flex items-center px-4 py-2.5 sm:px-5 lg:border-r lg:border-white/12">
            <AnalitoraLogo dark />
          </div>

          {/* Center Segmented Square Navigation Grid Cells (clean, no numbers) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex flex-1 items-stretch justify-center divide-x divide-white/10"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  className={`relative flex items-center px-4 xl:px-5 text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-emerald-400/15 text-emerald-300'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-400" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Square Action Cell */}
          <div className="hidden lg:flex items-stretch border-l border-white/12">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 bg-emerald-400 px-6 text-xs font-extrabold uppercase tracking-wider text-[#0F1714] transition-colors hover:bg-emerald-300"
            >
              Briefing
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </a>
          </div>

          {/* Mobile Square Menu Button */}
          <div className="flex lg:hidden items-center pr-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-none border border-emerald-400/40 bg-white/5 p-2 text-white hover:bg-emerald-400/15"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Square Grid Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/15 bg-[#0C1210]">
            <div className="grid grid-cols-2 divide-x divide-y divide-white/10 border-b border-white/10">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveHref(item.href);
                    setMobileOpen(false);
                  }}
                  className="flex items-center px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-200 hover:bg-white/10 hover:text-emerald-300"
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-1.5 bg-emerald-400 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0F1714]"
            >
              Briefing
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
