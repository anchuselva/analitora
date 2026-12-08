import { ArrowRight } from 'lucide-react';
import { AnalitoraLogo } from './Navbar';

const FOOTER_COLUMNS = [
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Our Platform', href: '#capabilities' },
      { label: 'Contact Us', href: '#contact' },
    ],
  },
  {
    heading: 'Platform',
    links: [
      { label: 'Data Management', href: '#capabilities' },
      { label: 'KPI Management', href: '#capabilities' },
      { label: 'Business Dashboards', href: '#live-demo' },
      { label: 'Decision Management', href: '#live-demo' },
    ],
  },
  {
    heading: 'Target Users',
    links: [
      { label: 'Executives & Owners', href: '#applications' },
      { label: 'BI & Data Analysts', href: '#applications' },
      { label: 'Department Managers', href: '#applications' },
      { label: 'Operations Teams', href: '#applications' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Live Demo', href: '#live-demo' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#contact' },
      { label: 'Terms & Conditions', href: '#contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t-2 border-[#0F1714] bg-[#0E1412] text-white pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Reference-Style Split: Brand Badge Left + Overlapping Dark Framed CTA Box Right */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center pb-12 border-b border-slate-800">
          <div className="lg:col-span-5 space-y-4">
            <AnalitoraLogo dark />
            <p className="max-w-sm text-xs leading-relaxed text-slate-300">
              Analitora is an enterprise business intelligence and analytics platform focused on
              structured enterprise data management, configurable KPI workflows, performance
              dashboards, and coordinated management decisions.
            </p>
            <div className="inline-block rounded-md border border-emerald-400/50 bg-emerald-400/10 px-2.5 py-1 font-mono-num text-xs font-bold text-emerald-300">
              analitora.net
            </div>
          </div>

          {/* Overlapping Framed CTA Box echoing reference bottom-right dark card */}
          <div className="lg:col-span-7">
            <div className="relative border border-white/15 bg-[#121B17] p-6">
              <span className="pointer-events-none absolute -top-[2px] -left-[2px] h-2 w-2 border-t-2 border-l-2 border-emerald-400" aria-hidden="true" />
              <span className="pointer-events-none absolute -bottom-[2px] -right-[2px] h-2 w-2 border-b-2 border-r-2 border-emerald-400" aria-hidden="true" />
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-white">
                    Ready to Consolidate Your Enterprise Performance Data?
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">
                    Explore the interactive workspace demonstration or request a tailored platform
                    briefing for your departments.
                  </p>
                </div>
                <a
                  href="#live-demo"
                  className="shrink-0 inline-flex items-center justify-center gap-2 border border-emerald-400 bg-emerald-400 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0F1714] hover:bg-emerald-300 transition-colors"
                >
                  Launch Demo
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Column Footer Links */}
        <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                {col.heading}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-slate-300 transition-colors hover:text-emerald-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Analitora (analitora.net). All rights reserved.</p>
          <p>Enterprise Business Intelligence &amp; Analytics Platform</p>
        </div>
      </div>
    </footer>
  );
}
