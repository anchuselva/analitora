import { Check, ArrowRight } from 'lucide-react';

interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: string;
  priceSuffix?: string;
  recommended?: boolean;
  isEnterprise?: boolean;
  cta: string;
  features: string[];
}

const PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description:
      'For small teams centralizing initial business datasets, core KPIs, and standard reporting.',
    price: '$119',
    priceSuffix: 'per month',
    cta: 'Get started',
    features: [
      'Structured dataset consolidation & organizational records',
      'Standard business performance dashboards & core KPIs',
      'Basic management decision records & standard support',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    description:
      'For growing organizations needing expanded analytics, dashboard customization, and KPI management.',
    price: '$319',
    priceSuffix: 'per month',
    recommended: true,
    cta: 'Get started',
    features: [
      'Expanded enterprise data capacity & department dashboards',
      'Advanced KPI configuration & decision action tracking',
      'Exportable structured reports & priority support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description:
      'Tailored for large organizations requiring multi-department access, governance, and custom onboarding.',
    price: 'Custom',
    isEnterprise: true,
    cta: 'Contact us',
    features: [
      'Multi-department workspaces & organizational access controls',
      'Advanced KPI workflows, decision governance & custom dashboards',
      'Dedicated onboarding & enterprise support',
    ],
  },
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative py-14 lg:py-18 bg-[#0E1412] text-white border-b border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Signature Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-none border-2 border-[#0F1714] bg-emerald-300 px-3 py-1 font-mono-num text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0F1714] shadow-[3px_3px_0px_#059669]">
            Subscription Plans · Enterprise Tiers
          </span>
          <h2 className="mt-3.5 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
            Flexible Intelligence for{' '}
            <span className="text-emerald-400">Every Organization.</span>
          </h2>
        </div>

        {/* 3 COMPACT SHARP-SQUARE HORIZONTAL PRICING CARDS */}
        <div className="mt-9 space-y-3.5">
          {PLANS.map((plan) => {
            const isHighlightedCard = Boolean(plan.isEnterprise);

            return (
              <div
                key={plan.id}
                className={`rounded-none border border-[#0F1714] p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5 ${
                  isHighlightedCard
                    ? 'bg-emerald-300 text-[#0F1714]'
                    : 'bg-white text-[#0F1714]'
                }`}
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-center">
                  {/* LEFT HALF */}
                  <div className="md:col-span-5 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-base font-extrabold uppercase tracking-wide text-[#0F1714]">
                        {plan.name}
                      </h3>
                      {plan.recommended && (
                        <span className="rounded-none border border-emerald-700/40 bg-emerald-100 px-2 py-0.5 font-mono-num text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                          Recommended
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="font-display font-mono-num text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1714]">
                        {plan.price}
                      </span>
                      {plan.priceSuffix && (
                        <span className="text-xs text-slate-500">{plan.priceSuffix}</span>
                      )}
                    </div>

                    <p
                      className={`text-xs leading-relaxed max-w-xs ${
                        isHighlightedCard ? 'text-[#0F1714]/80' : 'text-slate-600'
                      }`}
                    >
                      {plan.description}
                    </p>

                    <div className="pt-1">
                      <a
                        href="#contact"
                        className={`inline-flex items-center gap-2 rounded-none px-5 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors ${
                          isHighlightedCard
                            ? 'bg-[#0E1412] text-white hover:bg-[#1A2621]'
                            : 'border border-[#0F1714] bg-white text-[#0F1714] hover:bg-[#0E1412] hover:text-white'
                        }`}
                      >
                        {plan.cta}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* RIGHT HALF */}
                  <div className="md:col-span-7 md:border-l md:border-[#0F1714]/12 md:pl-7">
                    <div className="font-display text-xs font-extrabold uppercase tracking-wider text-[#0F1714]">
                      What&apos;s included
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2.5 text-xs sm:text-[13px] ${
                            isHighlightedCard ? 'text-[#0F1714]/90 font-medium' : 'text-slate-700'
                          }`}
                        >
                          <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-none bg-[#0E1412] text-emerald-300">
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
