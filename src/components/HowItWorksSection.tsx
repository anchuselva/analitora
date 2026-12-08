import { Database, SlidersHorizontal, LineChart, ClipboardList } from 'lucide-react';

interface WorkflowStep {
  num: string;
  tagTop: string;
  tagBottom: string;
  title: string;
  description: string;
  side: 'left' | 'right';
  ringColor: string;
  circleBg: string;
  chevronBg: string;
  dotColor: string;
  icon: typeof Database;
}

const STEPS: WorkflowStep[] = [
  {
    num: '01',
    tagTop: 'DATA',
    tagBottom: 'A',
    title: 'Consolidate Business Data',
    description:
      'Organize datasets, operational logs, and departmental records in one workspace.',
    side: 'left',
    ringColor: '#34D399',
    circleBg: '#10B981',
    chevronBg: '#059669',
    dotColor: '#34D399',
    icon: Database,
  },
  {
    num: '02',
    tagTop: 'METRICS',
    tagBottom: 'B',
    title: 'Configure Core Metrics',
    description:
      'Define KPIs, analytical metrics, and clear targets tailored to each department.',
    side: 'right',
    ringColor: '#10B981',
    circleBg: '#059669',
    chevronBg: '#047857',
    dotColor: '#10B981',
    icon: SlidersHorizontal,
  },
  {
    num: '03',
    tagTop: 'INSIGHT',
    tagBottom: 'C',
    title: 'Analyze Performance',
    description:
      'Explore dashboards, spot performance variations, and prepare structured reports.',
    side: 'left',
    ringColor: '#059669',
    circleBg: '#047857',
    chevronBg: '#065F46',
    dotColor: '#059669',
    icon: LineChart,
  },
  {
    num: '04',
    tagTop: 'ACTION',
    tagBottom: 'D',
    title: 'Coordinate Decisions',
    description:
      'Document management decisions, assign follow-up actions, and track progress.',
    side: 'right',
    ringColor: '#F59E0B',
    circleBg: '#D97706',
    chevronBg: '#B45309',
    dotColor: '#F59E0B',
    icon: ClipboardList,
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden py-20 lg:py-24 bg-[#0E1412] text-white border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-none border-2 border-[#0F1714] bg-emerald-300 px-3 py-1 font-mono-num text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0F1714] shadow-[3px_3px_0px_#059669]">
            How Analitora Works · 04 Stages
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
            From Business Information to{' '}
            <span className="text-emerald-400">Informed Decisions.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            A structured four-stage workflow connecting departmental records to accountable
            management execution.
          </p>
        </div>

        {/* PRECISION-ALIGNED ALTERNATING ZIG-ZAG CAPSULE INFOGRAPHIC */}
        <div className="relative mt-14">
          {/* Diagonal zig-zag line hitting dead-center of all 4 circular dot nodes */}
          <svg
            viewBox="0 0 1000 540"
            preserveAspectRatio="none"
            className="pointer-events-none hidden lg:block absolute inset-0 h-full w-full z-0"
            aria-hidden="true"
          >
            <polyline
              points="546,60 454,198 546,342 454,480"
              fill="none"
              stroke="rgba(52, 211, 153, 0.45)"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
          </svg>

          <div className="space-y-6 relative z-10">
            {STEPS.map((step) => {
              const Icon = step.icon;
              const isLeft = step.side === 'left';

              return (
                <div
                  key={step.num}
                  className={`flex items-center ${
                    isLeft ? 'lg:justify-start' : 'lg:justify-end'
                  }`}
                >
                  <div
                    className={`relative flex w-full lg:w-[56%] items-center ${
                      isLeft ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    {/* UNIFORM-HEIGHT CAPSULE BODY — ZERO TEXT TRUNCATION */}
                    <div
                      className={`relative z-20 flex flex-1 min-h-[112px] items-center gap-4 rounded-full border-[5px] border-[#1E2C26] bg-[#F6F5F0] text-[#0F1714] shadow-lg shadow-black/35 py-4 ${
                        isLeft
                          ? 'pl-5 pr-16 sm:pl-6 sm:pr-18 text-left'
                          : 'pr-5 pl-16 sm:pr-6 sm:pl-18 text-right flex-row-reverse'
                      }`}
                    >
                      {/* Outer Icon Circle */}
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white border border-slate-200 text-[#0F1714]">
                        <Icon className="h-5 w-5" />
                      </div>

                      {/* Clean Single-Line Title + Full Unclipped Description */}
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-sm sm:text-[15px] font-extrabold uppercase tracking-tight text-[#0F1714]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {step.description}
                        </p>
                      </div>

                      {/* CONCENTRIC STEP RING BADGE flush on inner capsule edge */}
                      <div
                        className={`absolute top-1/2 -translate-y-1/2 z-30 flex h-[96px] w-[96px] items-center justify-center rounded-full bg-[#F6F5F0] shadow-md ${
                          isLeft ? '-right-10' : '-left-10'
                        }`}
                        style={{ border: `6px solid ${step.ringColor}` }}
                      >
                        <div
                          className="flex h-16 w-16 flex-col items-center justify-center rounded-full text-white"
                          style={{ backgroundColor: step.circleBg }}
                        >
                          <span className="font-mono-num text-[8.5px] font-bold uppercase tracking-widest opacity-90">
                            STEP
                          </span>
                          <span className="font-display font-mono-num text-lg font-extrabold leading-none mt-0.5">
                            {step.num}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* SEAMLESS POINTED CHEVRON RIBBON */}
                    <div
                      className={`hidden sm:flex shrink-0 items-center z-10 ${
                        isLeft ? 'ml-5' : 'mr-5'
                      }`}
                    >
                      <div
                        className="flex h-14 w-[84px] flex-col items-center justify-center text-white shadow-md"
                        style={{
                          backgroundColor: step.chevronBg,
                          clipPath: isLeft
                            ? 'polygon(0% 0%, 74% 0%, 100% 50%, 74% 100%, 0% 100%)'
                            : 'polygon(26% 0%, 100% 0%, 100% 100%, 26% 100%, 0% 50%)',
                          paddingLeft: isLeft ? '12px' : '16px',
                          paddingRight: isLeft ? '16px' : '12px',
                        }}
                      >
                        <span className="font-mono-num text-[8.5px] font-bold uppercase tracking-wider opacity-90">
                          {step.tagTop}
                        </span>
                        <span className="font-display text-xs font-extrabold leading-tight">
                          {step.tagBottom}
                        </span>
                      </div>
                    </div>

                    {/* DEAD-CENTER ALIGNED DOT NODE */}
                    <div
                      className={`hidden lg:flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1C2A24] border border-emerald-400/35 shadow-md ${
                        isLeft ? 'ml-3' : 'mr-3'
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: step.dotColor }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
