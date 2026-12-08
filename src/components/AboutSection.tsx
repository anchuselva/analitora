import { useState } from 'react';
import {
  Layers,
  ArrowRight,
  Database,
  SlidersHorizontal,
  ClipboardCheck,
} from 'lucide-react';

const BUSINESS_VALUE = [
  {
    code: 'V-01',
    title: 'Centralized Business Information',
    description:
      'Consolidates business datasets, organizational records, and operational information into one structured workspace for easier access and review.',
  },
  {
    code: 'V-02',
    title: 'Clear Performance Visibility',
    description:
      'Improves visibility into organizational performance and business metrics through configurable KPIs, analytical dashboards, and reporting workflows.',
  },
  {
    code: 'V-03',
    title: 'Consistent, Data-Informed Decisions',
    description:
      'Supports consistent, data-informed decision-making and operational planning by organizing analytical insights, decision records, and follow-up actions.',
  },
];

const CORE_CONCEPT = [
  {
    icon: Database,
    action: 'Consolidate',
    detail: 'Business datasets, organizational records, and operational information.',
  },
  {
    icon: SlidersHorizontal,
    action: 'Configure',
    detail: 'KPIs, analytical dashboards, and performance reporting workflows.',
  },
  {
    icon: ClipboardCheck,
    action: 'Coordinate',
    detail: 'Business insights, decision records, and follow-up action plans.',
  },
];

const BRIEF_SLIDES = [
  {
    tag: 'CORE BUSINESS PROBLEM',
    heading: 'Eliminating Fragmented Reporting',
    text: 'Organizations often depend on disconnected data sources, spreadsheets, and departmental reports—creating difficulties in consolidating information, maintaining consistent KPIs, and translating findings into practical decisions.',
  },
  {
    tag: 'PLATFORM SCOPE',
    heading: 'Structured Workflows With Human Oversight',
    text: 'Analitora focuses on structured enterprise data management and configurable analytical workflows. It empowers teams to review performance variations, prepare reports, and coordinate follow-up actions without black-box automation.',
  },
];

export default function AboutSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const activeSlide = BRIEF_SLIDES[slideIndex];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200 bg-[#F4F5F0] py-20 text-[#0F1714] lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(5,150,105,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(5,150,105,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 border-2 border-[#0F1714] bg-emerald-300 px-3 py-1.5 font-mono-num text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#0F1714] shadow-[3px_3px_0_#0F1714]">
              About Analitora · Core Concept &amp; Value
            </span>

            <h2 className="mt-5 font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-[#0F1714] sm:text-4xl">
              One workspace for{' '}
              <span className="text-emerald-700">clearer decisions.</span>
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              A centralized enterprise business intelligence workspace designed to consolidate
              datasets, maintain consistent KPIs, and support structured management decisions.
            </p>
          </div>

          <a
            href="#live-demo"
            className="group inline-flex shrink-0 items-center gap-2 self-start font-mono-num text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-800 transition hover:text-[#0F1714] lg:self-auto"
          >
            Explore Interactive Workspace
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="relative mt-12 border-2 border-[#0F1714] bg-white shadow-[8px_8px_0_#059669]">
          <span className="pointer-events-none absolute -left-[2px] -top-[2px] z-20 h-3 w-3 border-l-2 border-t-2 border-emerald-500" aria-hidden="true" />
          <span className="pointer-events-none absolute -right-[2px] -top-[2px] z-20 h-3 w-3 border-r-2 border-t-2 border-emerald-500" aria-hidden="true" />
          <span className="pointer-events-none absolute -bottom-[2px] -left-[2px] z-20 h-3 w-3 border-b-2 border-l-2 border-emerald-500" aria-hidden="true" />
          <span className="pointer-events-none absolute -bottom-[2px] -right-[2px] z-20 h-3 w-3 border-b-2 border-r-2 border-emerald-500" aria-hidden="true" />

          <div className="grid lg:grid-cols-12">
            <div className="relative isolate flex flex-col overflow-hidden bg-[#0D1713] p-6 text-white sm:p-8 lg:col-span-7 lg:p-10">
              <div className="pointer-events-none absolute inset-0 -z-10 bg-dot-matrix-light opacity-20" aria-hidden="true" />
              <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" aria-hidden="true" />

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center border-2 border-emerald-400 bg-emerald-400 text-[#0D1713]">
                    <Layers className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-display text-sm font-extrabold text-white">
                      Analitora Platform
                    </div>
                    <div className="text-xs font-medium text-emerald-300">
                      Enterprise Business Intelligence &amp; Analytics
                    </div>
                  </div>
                </div>
                <span className="font-mono-num text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  analitora.net
                </span>
              </div>

              <div className="mt-7 max-w-2xl">
                <span className="font-mono-num text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
                  {activeSlide.tag}
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  {activeSlide.heading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {activeSlide.text}
                </p>
              </div>

              <div className="mt-auto flex flex-wrap gap-2 border-t border-white/15 pt-6">
                {BRIEF_SLIDES.map((slide, index) => (
                  <button
                    key={slide.tag}
                    type="button"
                    aria-pressed={slideIndex === index}
                    onClick={() => setSlideIndex(index)}
                    className={`cursor-pointer border px-3 py-2 font-mono-num text-[9px] font-bold uppercase tracking-[0.12em] transition-colors ${
                      slideIndex === index
                        ? 'border-emerald-400 bg-emerald-400 text-[#0D1713]'
                        : 'border-white/20 bg-white/5 text-slate-300 hover:border-emerald-300 hover:text-white'
                    }`}
                  >
                    0{index + 1} · {slide.tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t-2 border-[#0F1714] bg-[#F6F5F0] p-6 sm:p-8 lg:col-span-5 lg:border-l-2 lg:border-t-0 lg:p-9">
              <div className="flex items-start justify-between gap-4 border-b border-slate-300 pb-5">
                <div>
                  <span className="font-mono-num text-[9px] font-bold uppercase tracking-[0.18em] text-emerald-700">
                    Platform flow
                  </span>
                  <h3 className="mt-1 font-display text-lg font-extrabold uppercase text-[#0F1714]">
                    Three connected pillars
                  </h3>
                </div>
                <span className="border border-[#0F1714] bg-white px-2.5 py-1 font-mono-num text-[9px] font-bold text-[#0F1714]">
                  03 STEPS
                </span>
              </div>

              <div className="mt-5">
                {CORE_CONCEPT.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.action}
                      className="relative flex gap-4 border-b border-slate-300 py-5 last:border-b-0 last:pb-0"
                    >
                      {index < CORE_CONCEPT.length - 1 && (
                        <span
                          className="absolute left-5 top-14 h-[calc(100%-2rem)] w-px bg-emerald-600/40"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#0F1714] bg-white text-emerald-700">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div className="pt-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-num text-[9px] font-bold text-emerald-700">
                            0{index + 1}
                          </span>
                          <h4 className="font-display text-sm font-extrabold uppercase text-[#0F1714]">
                            {item.action}
                          </h4>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <a
                href="#live-demo"
                className="group mt-6 inline-flex items-center gap-2 border-2 border-[#0F1714] bg-emerald-300 px-3 py-2 font-mono-num text-[9px] font-extrabold uppercase tracking-[0.1em] text-[#0F1714] shadow-[3px_3px_0_#0F1714] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#0F1714]"
              >
                Explore the workspace
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 border-t-2 border-[#0F1714] bg-white md:grid-cols-3">
            {BUSINESS_VALUE.map((pillar, index) => (
              <div
                key={pillar.code}
                className="border-b border-slate-300 p-5 last:border-b-0 md:border-b-0 md:border-r md:p-6 md:last:border-r-0"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="h-[3px] w-9 bg-emerald-500" aria-hidden="true" />
                  <span className="font-mono-num text-[9px] font-bold text-slate-400">
                    {pillar.code} · 0{index + 1}
                  </span>
                </div>
                <h4 className="font-display text-sm font-extrabold text-[#0F1714]">
                  {pillar.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
