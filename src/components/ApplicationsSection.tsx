import { Briefcase, BarChart3, Settings2, Check } from 'lucide-react';

const TARGET_USERS = [
  {
    code: 'U-01',
    title: 'Business Executives, Owners & Senior Management',
    roleTag: 'Leadership & Strategy',
    icon: Briefcase,
    description:
      'Review consolidated organizational performance, evaluate strategic KPIs across departments, and document high-level management decisions without wading through disconnected spreadsheets.',
    highlights: [
      'Consolidated executive performance dashboards',
      'Consistent company-wide KPI visibility',
      'Documented decision history & governance review',
    ],
    metrics: [
      { label: 'Company KPI Index', value: '92%' },
      { label: 'Documented Decisions', value: '14' },
    ],
  },
  {
    code: 'U-02',
    title: 'Business Intelligence & Data Analysts',
    roleTag: 'Analytics & Reporting',
    icon: BarChart3,
    description:
      'Organize enterprise datasets, configure analytical metrics and KPI thresholds, identify performance variations, and prepare structured performance reports for stakeholders.',
    highlights: [
      'Centralized dataset categorization & source tracking',
      'Configurable KPI definitions & variance analysis',
      'Repeatable performance reporting workflows',
    ],
    metrics: [
      { label: 'Active Business KPIs', value: '48' },
      { label: 'Governed Datasets', value: '07' },
    ],
  },
  {
    code: 'U-03',
    title: 'Department Managers & Enterprise Operations Teams',
    roleTag: 'Operations & Execution',
    icon: Settings2,
    description:
      'Monitor departmental operational indicators across Finance, Sales, Marketing, and Operations, translate analytical findings into practical action plans, and track follow-up completion.',
    highlights: [
      'Department-specific operational dashboards',
      'Action assignment, due dates & progress tracking',
      'Coordinated operational planning across teams',
    ],
    metrics: [
      { label: 'Ops Efficiency', value: '89.6%' },
      { label: 'Actions On Track', value: '88%' },
    ],
  },
];

export default function ApplicationsSection() {
  return (
    <section
      id="applications"
      className="relative isolate overflow-hidden border-b border-slate-200 bg-[#F4F5F0] py-24 text-[#0F1714] lg:py-28"
    >
      <div
        className="pointer-events-none absolute -right-36 -top-32 -z-10 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 -left-36 -z-10 h-96 w-96 rounded-full bg-teal-100/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-700/15 bg-white/80 px-4 py-2 font-mono-num text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-800 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Made for the people behind the numbers
          </span>
          <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0F1714] sm:text-4xl lg:text-5xl">
            Clear insight for{' '}
            <span className="text-emerald-700">every kind of team.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            One workspace that gives leaders, analysts, and operators the context to move forward
            with confidence.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {TARGET_USERS.map((group, index) => {
            const Icon = group.icon;
            return (
              <article
                key={group.code}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_-18px_rgba(15,23,20,0.28)] transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_22px_45px_-24px_rgba(5,150,105,0.35)] sm:p-7"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-200"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -right-1 top-8 font-mono-num text-8xl font-bold leading-none text-emerald-950/[0.035]"
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>

                <div className="relative flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-700/10 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-50 px-3 py-1.5 font-mono-num text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500 ring-1 ring-slate-200/80">
                    {group.code} <span className="text-emerald-600">/</span> {group.roleTag}
                  </span>
                </div>

                <h3 className="relative mt-6 font-display text-xl font-extrabold leading-snug text-[#0F1714]">
                  {group.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {group.description}
                </p>

                <div className="mt-6 rounded-xl bg-[#F7F8F5] p-4">
                  <div className="mb-3 font-mono-num text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    At a glance
                  </div>
                  <ul className="space-y-3">
                    {group.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-slate-700"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                          <Check className="h-2.5 w-2.5 text-emerald-700 stroke-[3]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto grid grid-cols-2 gap-3 pt-5">
                  {group.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-3"
                    >
                      <div className="text-[10px] font-medium leading-snug text-slate-500">
                        {metric.label}
                      </div>
                      <div className="mt-1.5 font-mono-num text-xl font-extrabold tracking-tight text-emerald-700">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
