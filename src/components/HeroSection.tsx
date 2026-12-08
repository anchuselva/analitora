import { ArrowRight, ChevronRight } from 'lucide-react';

const HERO_METRICS = [
  { code: 'M-01', value: '92%', label: 'Business Performance', accent: 'text-emerald-300' },
  { code: 'M-02', value: '$2.4M', label: 'Total Revenue (Sample)', accent: 'text-white' },
  { code: 'M-03', value: '48', label: 'Active Business KPIs', accent: 'text-emerald-300' },
  { code: 'M-04', value: '06', label: 'Connected Departments', accent: 'text-amber-300' },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[700px] lg:min-h-[780px] flex flex-col justify-between overflow-hidden bg-[#090D0C] text-white border-b-2 border-[#0F1714] pt-28 lg:pt-32"
    >
      {/* FULL-BLEED CINEMATIC ARCHITECTURAL VOLUMETRIC-SCAN BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/hero-architectural-bi.jpg"
          alt=""
          className="h-full w-full object-cover object-center lg:object-right scale-[1.01] -hue-rotate-30 saturate-95"
        />
        {/* Cinematic directional scrim preserving right-side luminous scan art */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090D0C]/96 via-[#090D0C]/74 to-[#090D0C]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090D0C] via-transparent to-[#090D0C]/55" />
        {/* Fine architectural optical grid lines */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(52,211,153,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(52,211,153,0.5) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* MAIN ARCHITECTURAL HERO CONTENT — UNOBSTRUCTED RIGHT-SIDE CINEMATIC ART */}
      <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 flex items-center px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-2xl space-y-6">
          {/* Precision System Coordinate Eyebrow */}
          <div className="inline-flex items-center gap-3 rounded-none border border-emerald-400/45 bg-[#0C1210]/85 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 bg-emerald-400 animate-pulse" />
            <span className="font-mono-num text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-300">
              SYS // ANALITORA.NET
            </span>
            <span className="text-white/25">|</span>
            <span className="font-mono-num text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-300">
              ENTERPRISE BI PLATFORM
            </span>
          </div>

          {/* Staggered Bold Architectural Headline */}
          <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[3.9rem]">
            <span className="block text-slate-100">Bring Your</span>
            <span className="mt-2 inline-flex flex-wrap items-center gap-3">
              <span className="inline-block rounded-none border-2 border-[#0F1714] bg-[#F6F5F0] px-4 py-1 text-[#0F1714] shadow-[5px_5px_0px_#059669]">
                Business Data
              </span>
              <span className="text-slate-300 font-bold">Into</span>
            </span>
            <span className="mt-2 block">
              <span className="bg-gradient-to-r from-emerald-300 via-emerald-200 to-amber-200 bg-clip-text text-transparent">
                Sharp Focus.
              </span>
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-200/95 sm:text-[1.0625rem]">
            Analitora helps organizations consolidate business information, evaluate operational
            performance, manage key performance indicators, and coordinate data-informed decisions
            through structured enterprise data management and configurable analytical workflows.
          </p>

          {/* Dual Architectural Square Action Blocks */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#capabilities"
              className="inline-flex items-center gap-2.5 rounded-none border-2 border-[#0F1714] bg-emerald-400 px-7 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0F1714] shadow-[5px_5px_0px_#059669] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-emerald-300"
            >
              Explore Platform
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </a>

            <a
              href="#live-demo"
              className="inline-flex items-center gap-2 rounded-none border-2 border-white/30 bg-[#0C1210]/75 px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:border-emerald-400 hover:bg-[#14201B]"
            >
              View Live Demo
              <ChevronRight className="h-4 w-4 text-emerald-400" />
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM FULL-WIDTH ARCHITECTURAL METRICS STRIP */}
      <div className="relative z-10 border-t border-white/15 bg-[#090D0C]/88 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/12 border-x border-white/12">
            {HERO_METRICS.map((item) => (
              <div
                key={item.code}
                className="px-4 py-4 sm:px-6 flex items-baseline justify-between gap-3"
              >
                <div>
                  <div
                    className={`font-display font-mono-num text-xl sm:text-2xl font-extrabold ${item.accent}`}
                  >
                    {item.value}
                  </div>
                  <div className="text-[11px] font-medium text-slate-400 mt-0.5">{item.label}</div>
                </div>
                <span className="hidden sm:inline-block font-mono-num text-[10px] font-bold text-slate-500">
                  {item.code}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
