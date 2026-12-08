import { type FormEvent, useState } from 'react';
import { Minus, Plus, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/analitoraData';

interface ContactFormState {
  fullName: string;
  businessEmail: string;
  companyName: string;
  industry: string;
  organizationSize: string;
  departmentsCount: string;
  requirements: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  fullName: '',
  businessEmail: '',
  companyName: '',
  industry: '',
  organizationSize: '',
  departmentsCount: '',
  requirements: '',
  subject: '',
  message: '',
};

export default function FaqAndContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.businessEmail.trim()) {
      nextErrors.businessEmail = 'Business email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail)) {
      nextErrors.businessEmail = 'Please enter a valid business email address.';
    }
    if (!form.companyName.trim()) nextErrors.companyName = 'Company name is required.';
    if (!form.industry) nextErrors.industry = 'Please select an industry.';
    if (!form.organizationSize) nextErrors.organizationSize = 'Please select organization size.';
    if (!form.departmentsCount) nextErrors.departmentsCount = 'Please select number of departments.';
    if (!form.requirements) nextErrors.requirements = 'Please select primary requirements.';
    if (!form.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (form.message.trim().length < 15) {
      nextErrors.message = 'Please provide at least 15 characters describing your inquiry.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const updateField = <K extends keyof ContactFormState>(key: K, value: ContactFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const inputClass =
    'w-full border border-slate-300 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#0F1714] placeholder:text-slate-400 focus:bg-white focus:border-emerald-600 focus:outline-none transition-colors';

  return (
    <>
      {/* SECTION 09 – FAQ */}
      <section
        id="faq"
        className="relative py-20 lg:py-24 bg-white text-[#0F1714] border-b border-slate-200"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-none border-2 border-[#0F1714] bg-emerald-300 px-3 py-1 font-mono-num text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0F1714] shadow-[3px_3px_0px_#0F1714]">
              Frequently Asked Questions · Platform Guide
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-[#0F1714] sm:text-4xl">
              Everything You Need to Know{' '}
              <span className="text-emerald-600">About Analitora.</span>
            </h2>
          </div>

          <div className="mt-12 border border-slate-300 divide-y divide-slate-200 bg-white">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.question}
                  className={`transition-colors ${
                    isOpen ? 'bg-emerald-50/45 border-l-2 border-l-emerald-600' : 'bg-white hover:bg-[#FAF9F5]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="font-mono-num text-[11px] font-bold text-emerald-700">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-sm sm:text-[15px] font-bold text-[#0F1714]">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center border transition-colors ${
                        isOpen
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white text-[#0F1714]'
                      }`}
                    >
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pl-13 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT US */}
      <section id="contact" className="relative py-20 lg:py-24 bg-[#FAF9F5] text-[#0F1714]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-none border-2 border-[#0F1714] bg-emerald-300 px-3 py-1 font-mono-num text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0F1714] shadow-[3px_3px_0px_#0F1714]">
              Contact Analitora · Request Briefing
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-[#0F1714] sm:text-4xl">
              Let&apos;s Bring Clarity to{' '}
              <span className="text-emerald-600">Your Business Data.</span>
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Discover how Analitora can help your organization centralize information, monitor
              performance, and coordinate data-informed decisions.
            </p>
          </div>

          <div className="relative mt-12 border border-slate-300 bg-white p-6 sm:p-9">
            <span className="pointer-events-none absolute -top-[2px] -left-[2px] h-2.5 w-2.5 border-t-2 border-l-2 border-emerald-600" aria-hidden="true" />
            <span className="pointer-events-none absolute -top-[2px] -right-[2px] h-2.5 w-2.5 border-t-2 border-r-2 border-emerald-600" aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-[2px] -left-[2px] h-2.5 w-2.5 border-b-2 border-l-2 border-emerald-600" aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-[2px] -right-[2px] h-2.5 w-2.5 border-b-2 border-r-2 border-emerald-600" aria-hidden="true" />

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center border border-emerald-600 bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-extrabold text-[#0F1714]">
                  Inquiry Recorded Successfully
                </h3>
                <p className="mx-auto max-w-md text-sm text-slate-600">
                  Thank you, <strong className="text-[#0F1714]">{form.fullName}</strong>. Your
                  inquiry regarding{' '}
                  <strong className="text-emerald-700">{form.companyName}</strong> has been
                  validated in this demonstration interface.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(INITIAL_FORM);
                    setSubmitted(false);
                  }}
                  className="mt-2 inline-flex items-center gap-2 border border-emerald-600 bg-emerald-600 px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-emerald-500 cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {Object.keys(errors).length > 0 && (
                  <div className="flex items-center gap-2.5 border border-rose-500 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>Please review the highlighted fields before submitting your inquiry.</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                    {errors.fullName && <p className="mt-1 text-xs font-semibold text-rose-600">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="businessEmail" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Business Email *
                    </label>
                    <input
                      id="businessEmail"
                      type="email"
                      value={form.businessEmail}
                      onChange={(e) => updateField('businessEmail', e.target.value)}
                      placeholder="name@company.com"
                      className={inputClass}
                    />
                    {errors.businessEmail && (
                      <p className="mt-1 text-xs font-semibold text-rose-600">{errors.businessEmail}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="companyName" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Company Name *
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => updateField('companyName', e.target.value)}
                      placeholder="Your organization name"
                      className={inputClass}
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-xs font-semibold text-rose-600">{errors.companyName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="industry" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Industry *
                    </label>
                    <select
                      id="industry"
                      value={form.industry}
                      onChange={(e) => updateField('industry', e.target.value)}
                      className={inputClass}
                    >
                      <option value="">Select industry</option>
                      <option value="Financial Services">Financial Services</option>
                      <option value="Technology & SaaS">Technology &amp; SaaS</option>
                      <option value="Manufacturing & Supply Chain">Manufacturing &amp; Supply Chain</option>
                      <option value="Healthcare & Life Sciences">Healthcare &amp; Life Sciences</option>
                      <option value="Retail & Distribution">Retail &amp; Distribution</option>
                      <option value="Professional Services">Professional Services</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.industry && <p className="mt-1 text-xs font-semibold text-rose-600">{errors.industry}</p>}
                  </div>

                  <div>
                    <label htmlFor="organizationSize" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Organization Size *
                    </label>
                    <select
                      id="organizationSize"
                      value={form.organizationSize}
                      onChange={(e) => updateField('organizationSize', e.target.value)}
                      className={inputClass}
                    >
                      <option value="">Select size</option>
                      <option value="1-50 employees">1–50 employees</option>
                      <option value="51-250 employees">51–250 employees</option>
                      <option value="251-1000 employees">251–1,000 employees</option>
                      <option value="1000+ employees">1,000+ employees</option>
                    </select>
                    {errors.organizationSize && (
                      <p className="mt-1 text-xs font-semibold text-rose-600">{errors.organizationSize}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="departmentsCount" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Number of Departments *
                    </label>
                    <select
                      id="departmentsCount"
                      value={form.departmentsCount}
                      onChange={(e) => updateField('departmentsCount', e.target.value)}
                      className={inputClass}
                    >
                      <option value="">Select department count</option>
                      <option value="1-3 Departments">1–3 Departments</option>
                      <option value="4-8 Departments">4–8 Departments</option>
                      <option value="9-15 Departments">9–15 Departments</option>
                      <option value="16+ Departments">16+ Departments</option>
                    </select>
                    {errors.departmentsCount && (
                      <p className="mt-1 text-xs font-semibold text-rose-600">{errors.departmentsCount}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="requirements" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Business Requirements *
                    </label>
                    <select
                      id="requirements"
                      value={form.requirements}
                      onChange={(e) => updateField('requirements', e.target.value)}
                      className={inputClass}
                    >
                      <option value="">Select primary requirement</option>
                      <option value="Enterprise Data Centralization">Enterprise Data Centralization</option>
                      <option value="KPI & Metrics Management">KPI &amp; Metrics Management</option>
                      <option value="Departmental BI Dashboards">Departmental BI Dashboards</option>
                      <option value="Decision & Action Coordination">Decision &amp; Action Coordination</option>
                      <option value="Full Enterprise Platform">Full Enterprise Platform</option>
                    </select>
                    {errors.requirements && (
                      <p className="mt-1 text-xs font-semibold text-rose-600">{errors.requirements}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Subject *
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => updateField('subject', e.target.value)}
                      placeholder="Brief topic of your inquiry"
                      className={inputClass}
                    />
                    {errors.subject && <p className="mt-1 text-xs font-semibold text-rose-600">{errors.subject}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Tell us about your datasets, reporting goals, or departmental KPI requirements..."
                    className={inputClass}
                  />
                  {errors.message && <p className="mt-1 text-xs font-semibold text-rose-600">{errors.message}</p>}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                  <p className="text-xs text-slate-500">All fields marked with * are required.</p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 border border-emerald-600 bg-emerald-600 px-8 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-emerald-500 cursor-pointer"
                  >
                    Send Inquiry
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
