import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Building2 } from 'lucide-react';

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  department: string;
  focus: string;
  quote: string;
  staggerClass: string;
  imageSrc: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'exec-1',
    name: 'Henrik Solberg',
    role: 'Chief Operating Officer',
    company: 'Varde Maritime Holdings',
    department: 'Executive Management',
    focus: 'Board-Level Visibility',
    quote:
      'Centralizing departmental datasets and KPI reviews gave leadership one clear view of performance before every board meeting.',
    staggerClass: 'lg:-translate-y-4',
    imageSrc: '/exec-portrait-1.jpg',
  },
  {
    id: 'exec-2',
    name: 'Alistair Bramwell',
    role: 'VP of Finance & Planning',
    company: 'Alder & Croft Infrastructure',
    department: 'Finance & Accounting',
    focus: 'Variance Governance',
    quote:
      'Linking budget variance indicators to documented decisions and follow-up actions made monthly financial reviews faster and clearer.',
    staggerClass: 'lg:translate-y-4',
    imageSrc: '/exec-portrait-2.jpg',
  },
  {
    id: 'exec-3',
    name: 'Tomasz Kowalczyk',
    role: 'Director of Business Intelligence',
    company: 'Brampton Freight Networks',
    department: 'Operations & Analytics',
    focus: 'Shared KPI Definitions',
    quote:
      'Departmental dashboards built on shared KPI definitions eliminated conflicting spreadsheets across our regional operations teams.',
    staggerClass: 'lg:-translate-y-4',
    imageSrc: '/exec-portrait-3.jpg',
  },
  {
    id: 'exec-4',
    name: 'Nadia Vermeer',
    role: 'VP of Commercial Strategy',
    company: 'Halcyon Grid Partners',
    department: 'Sales & Marketing',
    focus: 'Action Accountability',
    quote:
      'Tracking commercial metrics alongside assigned follow-up actions keeps our teams aligned on measurable operational targets.',
    staggerClass: 'lg:translate-y-4',
    imageSrc: '/exec-portrait-4.jpg',
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = TESTIMONIALS[activeIndex];

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-20 lg:py-24 bg-white text-[#0F1714] border-b border-slate-200"
    >
      {/* Subtle architectural grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(5,150,105,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(5,150,105,0.9) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
          <div className="text-center md:text-left">
            <span className="inline-block rounded-none border-2 border-[#0F1714] bg-emerald-300 px-3 py-1 font-mono-num text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0F1714] shadow-[3px_3px_0px_#0F1714]">
              Customer Perspectives · Leadership Voices
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-[#0F1714] sm:text-4xl">
              Better Visibility.{' '}
              <span className="text-emerald-600">More Informed Business Decisions.</span>
            </h2>
          </div>

          {/* Square Pagination Controls with progress segments */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
              {TESTIMONIALS.map((t, i) => (
                <span
                  key={t.id}
                  className={`h-1.5 transition-all duration-300 ${
                    i === activeIndex ? 'w-8 bg-emerald-600' : 'w-3 bg-slate-300'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-none border-2 border-[#0F1714] bg-white text-[#0F1714] shadow-[2px_2px_0px_#0F1714] hover:bg-emerald-50 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-none border-2 border-[#0F1714] bg-[#0E1412] text-emerald-300 shadow-[2px_2px_0px_#059669] hover:bg-[#1A2621] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* ROW 1: STAGGERED DIAGONAL PORTRAITS (no numbers) */}
        <div className="mt-14 mb-12 px-2 sm:px-4">
          <div className="grid grid-cols-2 gap-y-10 gap-x-4 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-6 items-end">
            {TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  aria-label={`Show testimonial from ${item.name}`}
                  className={`group relative mx-auto h-64 sm:h-72 w-full max-w-[245px] focus:outline-none cursor-pointer transition-all duration-300 ${item.staggerClass} ${
                    isSelected ? 'scale-[1.03] z-20' : 'opacity-80 hover:opacity-100 hover:scale-[1.02] z-10'
                  }`}
                >
                  <div
                    className={`relative h-full w-full overflow-hidden -skew-x-14 rounded-none border-2 bg-white transition-all duration-300 ${
                      isSelected
                        ? 'border-[#0F1714] shadow-[8px_8px_0px_#059669]'
                        : 'border-slate-300 shadow-[4px_4px_0px_#E2E8F0] group-hover:border-[#0F1714]'
                    }`}
                  >
                    <div className="h-full w-full skew-x-14 scale-115 flex items-end justify-center pt-3">
                      <img
                        src={item.imageSrc}
                        alt={`${item.name}, ${item.role} at ${item.company}`}
                        className={`h-full w-full object-cover object-top grayscale contrast-125 brightness-108 transition-transform duration-300 group-hover:scale-105`}
                      />
                    </div>

                    {/* Bottom emerald name strip on selected portrait */}
                    <div
                      className={`absolute bottom-0 left-0 right-0 skew-x-14 px-4 py-2 transition-all duration-300 ${
                        isSelected
                          ? 'translate-y-0 bg-[#0E1412]/92'
                          : 'translate-y-full bg-[#0E1412]/92'
                      }`}
                    >
                      <div className="font-display text-xs font-bold text-white truncate">
                        {item.name}
                      </div>
                      <div className="font-mono-num text-[9px] uppercase tracking-widest text-emerald-300 truncate">
                        {item.department}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ROW 2: FEATURED SPOTLIGHT + COMPACT ROSTER */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 border-2 border-[#0F1714] shadow-[6px_6px_0px_#0F1714]">
          {/* Featured Quote Spotlight */}
          <div className="relative lg:col-span-8 bg-[#0E1412] p-7 sm:p-10 text-white overflow-hidden">
            <Quote
              className="pointer-events-none absolute -top-4 -right-4 h-40 w-40 text-emerald-400/[0.07]"
              aria-hidden="true"
            />

            <div className="relative flex flex-wrap items-center gap-2.5">
              <span className="border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 font-mono-num text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-300">
                {active.department}
              </span>
              <span className="border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 font-mono-num text-[10px] font-bold uppercase tracking-[0.14em] text-amber-300">
                Focus · {active.focus}
              </span>
            </div>

            <blockquote
              key={active.id}
              className="relative mt-6 font-display text-xl sm:text-2xl font-semibold leading-snug text-white animate-[fadeIn_0.4s_ease]"
            >
              <span className="text-emerald-400">&ldquo;</span>
              {active.quote}
              <span className="text-emerald-400">&rdquo;</span>
            </blockquote>

            <div className="relative mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
              <div className="h-14 w-14 shrink-0 overflow-hidden border-2 border-emerald-400">
                <img
                  src={active.imageSrc}
                  alt=""
                  className="h-full w-full object-cover object-top grayscale contrast-125"
                />
              </div>
              <div className="min-w-0">
                <div className="font-display text-base font-extrabold text-white">
                  {active.name}
                </div>
                <div className="text-sm font-medium text-emerald-300">{active.role}</div>
                <div className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                  {active.company}
                </div>
              </div>
            </div>
          </div>

          {/* Compact Roster List */}
          <div className="lg:col-span-4 divide-y divide-slate-200 bg-[#FAF9F5]">
            {TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={`${item.id}-roster`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative flex w-full items-center gap-3.5 px-5 py-4 text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-white' : 'hover:bg-white/70'
                  }`}
                >
                  <span
                    className={`absolute left-0 top-0 bottom-0 w-[3px] transition-colors ${
                      isSelected ? 'bg-emerald-600' : 'bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
                  <div
                    className={`h-11 w-11 shrink-0 overflow-hidden border ${
                      isSelected ? 'border-[#0F1714]' : 'border-slate-300'
                    }`}
                  >
                    <img
                      src={item.imageSrc}
                      alt=""
                      className="h-full w-full object-cover object-top grayscale contrast-125"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`font-display text-sm font-bold truncate ${
                        isSelected ? 'text-[#0F1714]' : 'text-slate-700'
                      }`}
                    >
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500 truncate">{item.role}</div>
                    <div className="mt-0.5 font-mono-num text-[9.5px] uppercase tracking-widest text-emerald-700 truncate">
                      {item.department}
                    </div>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isSelected ? 'text-emerald-600' : 'text-slate-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
