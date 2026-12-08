import { useState } from 'react';
import {
  Database,
  Gauge,
  LayoutDashboard,
  ClipboardCheck,
  Check,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';

const CAPABILITIES = [
  {
    id: 'data',
    number: '01',
    title: 'Enterprise Data Management',
    badge: 'DATA CORE',
    shortDesc: 'Consolidate business datasets, departmental records, and source references.',
    icon: Database,
    items: [
      'Centralized business datasets',
      'Organizational records',
      'Operational information management',
      'Dataset categorization',
      'Source references',
      'Structured data organization',
    ],
    preview: (
      <div className="space-y-2.5 w-full">
        <div className="grid grid-cols-12 px-3 text-[10px] font-mono-num font-bold uppercase tracking-wider text-slate-400">
          <span className="col-span-5">Dataset Name</span>
          <span className="col-span-3">Category</span>
          <span className="col-span-2 text-right">Records</span>
          <span className="col-span-2 text-right">Status</span>
        </div>
        {[
          { name: 'Consolidated General Ledger', tag: 'Financial', rows: '184,200', status: 'Active' },
          { name: 'Regional Sales Pipeline', tag: 'Commercial', rows: '92,450', status: 'Active' },
          { name: 'Supply Chain Fulfillment Logs', tag: 'Operational', rows: '312,800', status: 'Reviewed' },
          { name: 'Enterprise Retention Ledger', tag: 'Customer', rows: '41,600', status: 'Active' },
        ].map((row) => (
          <div
            key={row.name}
            className="grid grid-cols-12 items-center rounded-none border border-white/10 bg-[#131D19] px-3 py-2.5 text-xs"
          >
            <span className="col-span-5 font-semibold text-white truncate pr-2">{row.name}</span>
            <span className="col-span-3">
              <span className="rounded bg-emerald-500/15 border border-emerald-400/25 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                {row.tag}
              </span>
            </span>
            <span className="col-span-2 text-right font-mono-num text-emerald-300 font-semibold">
              {row.rows}
            </span>
            <span className="col-span-2 text-right text-[10px] font-semibold text-emerald-300">
              {row.status}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'kpis',
    number: '02',
    title: 'KPI & Metrics Management',
    badge: 'KPI ENGINE',
    shortDesc: 'Configure custom business KPIs, performance targets, and historical tracking.',
    icon: Gauge,
    items: [
      'Configurable business KPIs',
      'Custom analytical metrics',
      'Performance targets',
      'KPI categorization',
      'Metric monitoring',
      'Historical performance tracking',
    ],
    preview: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
        {[
          { label: 'Revenue Growth', val: '+18.4%', target: '+15.0%', pct: 94, status: 'Exceeding' },
          { label: 'Customer Retention', val: '94.2%', target: '93.0%', pct: 96, status: 'Exceeding' },
          { label: 'Operational Efficiency', val: '89.6%', target: '90.0%', pct: 89, status: 'On Track' },
          { label: 'Expense Adherence', val: '96.4%', target: '98.0%', pct: 82, status: 'In Review' },
        ].map((k) => (
          <div
            key={k.label}
            className="rounded-none border border-white/10 bg-[#131D19] p-3.5"
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-slate-200">{k.label}</span>
              <span className="font-mono-num text-[10px] text-emerald-300">{k.status}</span>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="font-mono-num text-lg font-extrabold text-white">{k.val}</span>
              <span className="text-[10px] text-slate-400">Target {k.target}</span>
            </div>
            <div className="mt-2.5 h-1.5 w-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                style={{ width: `${k.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'dashboards',
    number: '03',
    title: 'Business Intelligence Dashboards',
    badge: 'ANALYTICS UI',
    shortDesc: 'Explore interactive departmental dashboards and cross-unit performance.',
    icon: LayoutDashboard,
    items: [
      'Interactive business dashboards',
      'Department-level performance',
      'Revenue and operational metrics',
      'Business performance comparisons',
      'Data visualization',
      'Customizable dashboard views',
    ],
    preview: (
      <div className="rounded-none border border-white/10 bg-[#131D19] p-4 w-full">
        <div className="flex items-center justify-between text-xs mb-4">
          <span className="font-semibold text-white">Departmental Performance Index (Sample)</span>
          <span className="font-mono-num text-[11px] text-emerald-300">Q4 · 6 UNITS</span>
        </div>
        <div className="grid grid-cols-6 gap-3 items-end h-36 pt-2 border-b border-white/10 pb-2">
          {[
            { d: 'EXEC', h: 94 },
            { d: 'FIN', h: 92 },
            { d: 'SLS', h: 93 },
            { d: 'OPS', h: 89 },
            { d: 'CSM', h: 95 },
            { d: 'IT', h: 88 },
          ].map((bar) => (
            <div key={bar.d} className="flex flex-col items-center gap-1.5 h-full justify-end">
              <span className="font-mono-num text-[10px] text-emerald-300 font-bold">{bar.h}%</span>
              <div
                className="w-full bg-gradient-to-t from-emerald-600 to-emerald-400"
                style={{ height: `${bar.h - 18}%` }}
              />
              <span className="font-mono-num text-[10px] text-slate-400">{bar.d}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'decisions',
    number: '04',
    title: 'Decision & Action Management',
    badge: 'GOVERNANCE',
    shortDesc: 'Document management decisions, assign follow-up actions, and track progress.',
    icon: ClipboardCheck,
    items: [
      'Document management decisions',
      'Record analytical findings',
      'Assign follow-up actions',
      'Track action statuses',
      'Monitor completion progress',
      'Maintain decision history',
    ],
    preview: (
      <div className="space-y-2.5 w-full">
        {[
          {
            id: 'DEC-204',
            title: 'Reallocate Q1 Regional Marketing Spend',
            owner: 'Revenue Ops',
            status: 'Approved',
            color: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
          },
          {
            id: 'DEC-205',
            title: 'Standardize Monthly Cost-Center Reviews',
            owner: 'Finance FP&A',
            status: 'In Review',
            color: 'text-amber-300 border-amber-400/30 bg-amber-500/10',
          },
          {
            id: 'DEC-206',
            title: 'Consolidate Fulfillment SLA Dashboards',
            owner: 'Operations',
            status: 'Implemented',
            color: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
          },
        ].map((d) => (
          <div
            key={d.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-none border border-white/10 bg-[#131D19] px-3.5 py-3 text-xs"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono-num text-[10px] font-bold text-emerald-300">{d.id}</span>
                <span className="text-[11px] text-slate-400">· {d.owner}</span>
              </div>
              <div className="font-semibold text-white mt-0.5 truncate">{d.title}</div>
            </div>
            <span className={`shrink-0 rounded-none border px-2.5 py-0.5 text-[10px] font-bold uppercase ${d.color}`}>
              {d.status}
            </span>
          </div>
        ))}
      </div>
    ),
  },
];

export default function CapabilitiesSection() {
  const [activeId, setActiveId] = useState<string>(CAPABILITIES[0].id);
  const active = CAPABILITIES.find((c) => c.id === activeId) || CAPABILITIES[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="capabilities"
      className="relative py-20 lg:py-24 bg-white text-[#0F1714] border-b-2 border-[#0F1714]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="max-w-3xl">
          <span className="inline-block rounded-none border-2 border-[#0F1714] bg-emerald-300 px-3 py-1 font-mono-num text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0F1714] shadow-[3px_3px_0px_#0F1714]">
            Platform Capabilities · 04 Core Modules
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-[#0F1714] sm:text-4xl">
            Everything Your Organization Needs to{' '}
            <span className="text-emerald-600">Understand Performance.</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Structured enterprise data management and configurable analytical workflows to review
            business information, identify performance variations, prepare reports, and coordinate
            follow-up actions.
          </p>
        </div>

        {/* UNIQUE ARCHITECTURAL SPLIT-CONSOLE CAPABILITIES SHOWCASE */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* LEFT: 4-Row Vertical Architectural Module Selector */}
          <div className="lg:col-span-5 flex flex-col border-2 border-[#0F1714] bg-white shadow-[6px_6px_0px_#0F1714] divide-y-2 divide-[#0F1714]">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              const isSelected = cap.id === active.id;

              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveId(cap.id)}
                  aria-pressed={isSelected}
                  className={`group flex flex-1 items-center justify-between gap-4 p-5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0E1412] text-white border-l-4 border-l-emerald-400'
                      : 'bg-white text-[#0F1714] hover:bg-[#F6F5F0]'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-none border-2 transition-colors ${
                        isSelected
                          ? 'border-emerald-400 bg-emerald-400 text-[#0F1714]'
                          : 'border-[#0F1714] bg-[#F6F5F0] text-[#0F1714] group-hover:bg-emerald-50'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono-num text-[10px] font-extrabold uppercase tracking-widest ${
                            isSelected ? 'text-emerald-300' : 'text-emerald-600'
                          }`}
                        >
                          {cap.number} · {cap.badge}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-base font-extrabold leading-snug">
                        {cap.title}
                      </h3>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          isSelected ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {cap.shortDesc}
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    className={`h-5 w-5 shrink-0 transition-transform ${
                      isSelected
                        ? 'text-emerald-400 translate-x-0.5'
                        : 'text-slate-400 group-hover:text-[#0F1714]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* RIGHT: Spacious Dark Architectural Capability Preview Console */}
          <div className="lg:col-span-7 relative flex flex-col justify-between border-2 border-[#0F1714] bg-[#0E1412] text-white shadow-[6px_6px_0px_#059669]">
            {/* Corner crosshair ticks echoing square navbar */}
            <span className="pointer-events-none absolute -top-[3px] -left-[3px] h-2.5 w-2.5 border-t-2 border-l-2 border-emerald-400" aria-hidden="true" />
            <span className="pointer-events-none absolute -top-[3px] -right-[3px] h-2.5 w-2.5 border-t-2 border-r-2 border-emerald-400" aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-[3px] -left-[3px] h-2.5 w-2.5 border-b-2 border-l-2 border-emerald-400" aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-[3px] -right-[3px] h-2.5 w-2.5 border-b-2 border-r-2 border-emerald-400" aria-hidden="true" />

            {/* Console Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 px-6 py-4 bg-[#0D1411]">
              <div className="flex items-center gap-3">
                <ActiveIcon className="h-4.5 w-4.5 text-emerald-400" />
                <span className="font-mono-num text-xs font-extrabold uppercase tracking-wider text-white">
                  MODULE {active.number} // {active.title}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono-num text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                <span className="h-1.5 w-1.5 bg-emerald-400" />
                ILLUSTRATIVE PREVIEW
              </span>
            </div>

            {/* Live UI Preview Stage */}
            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div>{active.preview}</div>

              {/* Clean 2-Column Included Capabilities Checklist */}
              <div className="border-t border-white/12 pt-5">
                <div className="font-mono-num text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                  Included Capabilities
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {active.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400 stroke-[2.5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Console Footer */}
            <div className="flex items-center justify-between border-t border-white/12 bg-[#0D1411] px-6 py-3.5">
              <span className="font-mono-num text-[11px] text-slate-400">
                Analitora Enterprise Workspace
              </span>
              <a
                href="#live-demo"
                className="inline-flex items-center gap-1.5 font-mono-num text-xs font-extrabold uppercase tracking-wider text-emerald-300 hover:text-white transition-colors"
              >
                Try in Live Demo
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
