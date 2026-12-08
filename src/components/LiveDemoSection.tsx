import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  LayoutDashboard,
  Database,
  Gauge,
  BarChart3,
  FileCheck2,
  ListChecks,
  RotateCcw,
  Building2,
  Calendar,
  Search,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Info,
} from 'lucide-react';
import {
  CATEGORY_ANALYTICS_DATA,
  DATE_RANGES,
  type DateRangeFilter,
  DEMO_ACTIONS,
  DEMO_DATASETS,
  DEMO_DECISIONS,
  DEMO_KPIS,
  DEPARTMENT_MULTIPLIERS,
  DEPARTMENT_PERFORMANCE_DATA,
  DEPARTMENTS,
  type DepartmentFilter,
  type FollowUpAction,
  MONTHLY_REVENUE_SERIES,
  RANGE_MULTIPLIERS,
} from '../data/analitoraData';

type DemoTab =
  | 'overview'
  | 'datasets'
  | 'kpis'
  | 'analytics'
  | 'decisions'
  | 'actions';

const TABS: { id: DemoTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard },
  { id: 'datasets', label: 'Dataset Management', icon: Database },
  { id: 'kpis', label: 'KPI Performance', icon: Gauge },
  { id: 'analytics', label: 'Business Analytics', icon: BarChart3 },
  { id: 'decisions', label: 'Decision Management', icon: FileCheck2 },
  { id: 'actions', label: 'Follow-up Actions', icon: ListChecks },
];

const ACTION_STATUS_CYCLE: FollowUpAction['status'][] = [
  'Scheduled',
  'In Progress',
  'At Risk',
  'Completed',
];

function formatCurrencyK(valueInK: number) {
  if (valueInK >= 1000) {
    return `$${(valueInK / 1000).toFixed(2)}M`;
  }
  return `$${Math.round(valueInK)}K`;
}

export default function LiveDemoSection() {
  const [activeTab, setActiveTab] = useState<DemoTab>('overview');
  const [department, setDepartment] = useState<DepartmentFilter>('All Departments');
  const [dateRange, setDateRange] = useState<DateRangeFilter>('Full Year');
  const [datasetQuery, setDatasetQuery] = useState('');
  const [selectedKpiId, setSelectedKpiId] = useState<string>(DEMO_KPIS[0].id);
  const [selectedDecisionId, setSelectedDecisionId] = useState<string>(DEMO_DECISIONS[0].id);
  const [actionStatusFilter, setActionStatusFilter] = useState<'All' | FollowUpAction['status']>('All');
  const [actionsState, setActionsState] = useState<FollowUpAction[]>(DEMO_ACTIONS);

  const multiplier = RANGE_MULTIPLIERS[dateRange] * DEPARTMENT_MULTIPLIERS[department];

  const overviewMetrics = useMemo(() => {
    const revenueK = Math.round(2400 * multiplier);
    const expensesK = Math.round(1460 * multiplier);
    const netProfitK = revenueK - expensesK;
    const customers = Math.max(48, Math.round(1240 * DEPARTMENT_MULTIPLIERS[department]));
    const performance =
      department === 'All Departments'
        ? 92
        : Math.min(97, Math.max(85, Math.round(88 + DEPARTMENT_MULTIPLIERS[department] * 9)));
    const activeKpis =
      department === 'All Departments'
        ? 48
        : Math.max(6, Math.round(48 * DEPARTMENT_MULTIPLIERS[department] * 0.45));

    return [
      { label: 'Total Revenue', value: formatCurrencyK(revenueK), sub: '+18.4% vs prior period', accent: 'text-emerald-300' },
      { label: 'Total Expenses', value: formatCurrencyK(expensesK), sub: '96.4% budget adherence', accent: 'text-emerald-300' },
      { label: 'Net Profit', value: formatCurrencyK(netProfitK), sub: '39.2% operating margin', accent: 'text-emerald-300' },
      { label: 'Active Customers', value: customers.toLocaleString(), sub: '94.2% annual retention', accent: 'text-amber-300' },
      { label: 'Overall Performance', value: `${performance}%`, sub: 'Composite KPI index', accent: 'text-emerald-300' },
      { label: 'Active Business KPIs', value: String(activeKpis), sub: 'Across configured views', accent: 'text-emerald-300' },
    ];
  }, [multiplier, department]);

  const filteredRevenueSeries = useMemo(() => {
    const sliceCount =
      dateRange === 'Last 30 Days' ? 4 : dateRange === 'Q1 2026' ? 6 : dateRange === 'Q2 2026' ? 9 : 12;
    const deptFactor = DEPARTMENT_MULTIPLIERS[department];
    return MONTHLY_REVENUE_SERIES.slice(12 - sliceCount).map((row) => ({
      ...row,
      revenue: Math.round(row.revenue * deptFactor),
      expenses: Math.round(row.expenses * deptFactor),
    }));
  }, [dateRange, department]);

  const filteredDatasets = useMemo(() => {
    return DEMO_DATASETS.filter((ds) => {
      const matchesDept = department === 'All Departments' || ds.department === department;
      const q = datasetQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        ds.name.toLowerCase().includes(q) ||
        ds.category.toLowerCase().includes(q) ||
        ds.department.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [department, datasetQuery]);

  const filteredKpis = useMemo(() => {
    if (department === 'All Departments') return DEMO_KPIS;
    const exact = DEMO_KPIS.filter((k) => k.department === department);
    return exact.length > 0 ? exact : DEMO_KPIS;
  }, [department]);

  const selectedKpi =
    filteredKpis.find((k) => k.id === selectedKpiId) || filteredKpis[0];

  const filteredDecisions = useMemo(() => {
    if (department === 'All Departments') return DEMO_DECISIONS;
    const exact = DEMO_DECISIONS.filter((d) => d.department === department);
    return exact.length > 0 ? exact : DEMO_DECISIONS;
  }, [department]);

  const selectedDecision =
    filteredDecisions.find((d) => d.id === selectedDecisionId) || filteredDecisions[0];

  const filteredActions = useMemo(() => {
    return actionsState.filter((a) => {
      const matchesDept = department === 'All Departments' || a.department === department;
      const matchesStatus = actionStatusFilter === 'All' || a.status === actionStatusFilter;
      return matchesDept && matchesStatus;
    });
  }, [actionsState, department, actionStatusFilter]);

  const handleCycleActionStatus = (id: string) => {
    setActionsState((prev) =>
      prev.map((action) => {
        if (action.id !== id) return action;
        const currentIdx = ACTION_STATUS_CYCLE.indexOf(action.status);
        const nextStatus = ACTION_STATUS_CYCLE[(currentIdx + 1) % ACTION_STATUS_CYCLE.length];
        const nextProgress =
          nextStatus === 'Completed'
            ? 100
            : nextStatus === 'In Progress'
            ? 65
            : nextStatus === 'At Risk'
            ? 40
            : 20;
        return { ...action, status: nextStatus, progress: nextProgress };
      })
    );
  };

  const handleResetDemo = () => {
    setActiveTab('overview');
    setDepartment('All Departments');
    setDateRange('Full Year');
    setDatasetQuery('');
    setSelectedKpiId(DEMO_KPIS[0].id);
    setSelectedDecisionId(DEMO_DECISIONS[0].id);
    setActionStatusFilter('All');
    setActionsState(DEMO_ACTIONS);
  };

  return (
    <section
      id="live-demo"
      className="relative py-20 lg:py-24 bg-[#FAF9F5] text-[#0F1714] border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-none border-2 border-[#0F1714] bg-emerald-300 px-3 py-1 font-mono-num text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0F1714] shadow-[3px_3px_0px_#0F1714]">
            <Info className="h-3.5 w-3.5" />
            Interactive Demo · Illustrative Sample Data
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-[#0F1714] sm:text-4xl">
            See Your Entire Business Through{' '}
            <span className="text-emerald-600">One Intelligent Workspace.</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Explore how Analitora organizes datasets, monitors KPIs, visualizes departmental
            performance, and tracks management decisions in one unified interface.
          </p>
        </div>

        {/* Application Shell */}
        <div className="relative mt-12 overflow-hidden border border-slate-800 bg-[#0E1512] text-white shadow-xl shadow-black/15">
          {/* Top App Bar */}
          <div className="flex flex-col gap-4 border-b border-slate-800/90 bg-[#121B17] px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="h-4 w-px bg-slate-700" />
              <span className="text-xs font-semibold tracking-wide text-slate-200">
                Analitora Enterprise Workspace
              </span>
              <span className="rounded-md bg-amber-500/15 border border-amber-400/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                Demo Mode
              </span>
            </div>

            {/* Interactive Filters + Reset */}
            <div className="flex flex-wrap items-center gap-2.5">
              <label className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#070B24] px-3 py-1.5 text-xs text-slate-300">
                <Building2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span className="sr-only">Select Department</span>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value as DepartmentFilter)}
                  className="bg-transparent text-xs font-medium text-white focus:outline-none cursor-pointer"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept} className="bg-[#0E1512] text-white">
                      {dept}
                    </option>
                  ))}
                </select>
              </label>

              <label className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#070B24] px-3 py-1.5 text-xs text-slate-300">
                <Calendar className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <span className="sr-only">Select Date Range</span>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value as DateRangeFilter)}
                  className="bg-transparent text-xs font-medium text-white focus:outline-none cursor-pointer"
                >
                  {DATE_RANGES.map((range) => (
                    <option key={range} value={range} className="bg-[#0E1512] text-white">
                      {range}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Demo
              </button>
            </div>
          </div>

          {/* Category Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Dashboard Categories"
            className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-800/80 bg-[#101815] px-4 py-2.5 sm:px-6"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Workspace Body */}
          <div className="p-4 sm:p-6 min-h-[500px]">
            {/* A. EXECUTIVE OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                  {overviewMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-slate-800/90 bg-[#15211C]/85 p-4 transition-colors hover:border-emerald-400/35"
                    >
                      <div className="text-[11px] font-medium text-slate-400">{m.label}</div>
                      <div className={`mt-1.5 font-display font-mono-num text-2xl font-extrabold ${m.accent}`}>
                        {m.value}
                      </div>
                      <div className="mt-1 text-[11px] text-slate-400">{m.sub}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {/* Revenue vs Expenses Chart */}
                  <div className="lg:col-span-8 rounded-2xl border border-slate-800/90 bg-[#131D19]/80 p-5">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-sm font-bold text-white">
                          Revenue vs. Operating Expenses ({dateRange})
                        </h3>
                        <p className="text-xs text-slate-400">
                          Scope: {department} • Values in USD thousands (Illustrative)
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-[11px]">
                        <span className="flex items-center gap-1.5 text-emerald-300">
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Revenue
                        </span>
                        <span className="flex items-center gap-1.5 text-amber-300">
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Expenses
                        </span>
                      </div>
                    </div>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={filteredRevenueSeries}>
                          <defs>
                            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.35} />
                              <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.28} />
                              <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1F2E28" />
                          <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} />
                          <YAxis stroke="#94A3B8" fontSize={11} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#101815',
                              borderColor: '#334155',
                              borderRadius: '12px',
                              fontSize: '12px',
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="revenue"
                            name="Revenue ($K)"
                            stroke="#34D399"
                            strokeWidth={2.5}
                            fill="url(#revGrad)"
                          />
                          <Area
                            type="monotone"
                            dataKey="expenses"
                            name="Expenses ($K)"
                            stroke="#FBBF24"
                            strokeWidth={2}
                            fill="url(#expGrad)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Quick Department Snapshot */}
                  <div className="lg:col-span-4 rounded-2xl border border-slate-800/90 bg-[#131D19]/80 p-5 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-sm font-bold text-white">
                        Department Performance Index
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Target benchmark vs. current illustrative score
                      </p>
                      <div className="mt-4 space-y-3.5">
                        {DEPARTMENT_PERFORMANCE_DATA.map((item) => (
                          <div key={item.department}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-slate-200 font-medium">{item.department}</span>
                              <span className="font-mono-num text-emerald-300 font-semibold">
                                {item.score}%
                              </span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-slate-800/90 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-400"
                                style={{ width: `${item.score}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('kpis')}
                      className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
                    >
                      Inspect Detailed KPIs
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* B. DATASET MANAGEMENT */}
            {activeTab === 'datasets' && (
              <div className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Centralized Enterprise Datasets
                    </h3>
                    <p className="text-xs text-slate-400">
                      Showing {filteredDatasets.length} illustrative dataset records for {department}
                    </p>
                  </div>
                  <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={datasetQuery}
                      onChange={(e) => setDatasetQuery(e.target.value)}
                      placeholder="Filter datasets by name or category..."
                      className="w-full rounded-xl border border-slate-700/80 bg-[#070B24] py-2 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-800/90">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#15211C] text-slate-300 uppercase tracking-wider text-[11px]">
                      <tr>
                        <th className="px-4 py-3.5">Dataset Name</th>
                        <th className="px-4 py-3.5">Data Category</th>
                        <th className="px-4 py-3.5">Department</th>
                        <th className="px-4 py-3.5">Last Updated</th>
                        <th className="px-4 py-3.5 text-right">Record Count</th>
                        <th className="px-4 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70 bg-[#101815]/60">
                      {filteredDatasets.map((ds) => (
                        <tr key={ds.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="px-4 py-3.5">
                            <div className="font-semibold text-white">{ds.name}</div>
                            <div className="text-[11px] text-slate-400">
                              {ds.id} • {ds.sourceRef}
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className="rounded-md bg-emerald-500/15 border border-emerald-400/25 px-2 py-0.5 text-[11px] text-emerald-300">
                              {ds.category}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-slate-300">{ds.department}</td>
                          <td className="px-4 py-3.5 font-mono-num text-slate-300">
                            {ds.lastUpdated}
                          </td>
                          <td className="px-4 py-3.5 text-right font-mono-num font-semibold text-emerald-300">
                            {ds.recordCount.toLocaleString()}
                          </td>
                          <td className="px-4 py-3.5">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                                ds.status === 'Active'
                                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25'
                                  : ds.status === 'Reviewed'
                                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25'
                                  : 'bg-amber-500/15 text-amber-300 border border-amber-400/25'
                              }`}
                            >
                              {ds.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {filteredDatasets.length === 0 && (
                        <tr>
                          <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                            No sample datasets match the current filter. Try clearing the search or
                            resetting the demo.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* C. KPI PERFORMANCE DASHBOARD */}
            {activeTab === 'kpis' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Clickable KPI Cards */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="text-xs font-medium text-slate-400 mb-1">
                    Select any KPI card to inspect detailed historical performance:
                  </div>
                  {filteredKpis.map((kpi) => {
                    const isSelected = selectedKpi.id === kpi.id;
                    return (
                      <button
                        key={kpi.id}
                        type="button"
                        onClick={() => setSelectedKpiId(kpi.id)}
                        className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-emerald-400/70 bg-[#182620] shadow-lg shadow-emerald-950/40'
                            : 'border-slate-800/90 bg-[#131D19]/80 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-white">
                            {kpi.name}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                              kpi.status === 'Exceeding'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : kpi.status === 'On Track'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : 'bg-amber-500/15 text-amber-300'
                            }`}
                          >
                            {kpi.status}
                          </span>
                        </div>
                        <div className="mt-2 flex items-baseline justify-between">
                          <span className="font-mono-num text-xl font-extrabold text-emerald-300">
                            {kpi.value}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            Target: <strong className="text-slate-200">{kpi.target}</strong>
                          </span>
                        </div>
                        <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                            style={{ width: `${kpi.progress}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected KPI Detail Panel */}
                <div className="lg:col-span-7 rounded-2xl border border-slate-800/90 bg-[#131D19]/85 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                          {selectedKpi.category} • {selectedKpi.department}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-extrabold text-white">
                          {selectedKpi.name}
                        </h3>
                      </div>
                      <div className="text-right">
                        <div className="font-mono-num text-2xl font-extrabold text-emerald-300">
                          {selectedKpi.value}
                        </div>
                        <div className="text-xs text-slate-400">{selectedKpi.delta}</div>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-300">
                      {selectedKpi.summary}
                    </p>

                    <div className="mt-6 h-60 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={selectedKpi.history}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1F2E28" />
                          <XAxis dataKey="period" stroke="#94A3B8" fontSize={11} />
                          <YAxis stroke="#94A3B8" fontSize={11} domain={['auto', 'auto']} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#101815',
                              borderColor: '#334155',
                              borderRadius: '12px',
                              fontSize: '12px',
                            }}
                          />
                          <Line
                            type="monotone"
                            dataKey="actual"
                            name="Actual"
                            stroke="#34D399"
                            strokeWidth={3}
                            dot={{ r: 4, fill: '#34D399' }}
                          />
                          <Line
                            type="monotone"
                            dataKey="target"
                            name="Target"
                            stroke="#FBBF24"
                            strokeWidth={2}
                            strokeDasharray="5 5"
                            dot={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                    <span>Goal attainment progress: {selectedKpi.progress}%</span>
                    <button
                      type="button"
                      onClick={() => setActiveTab('decisions')}
                      className="font-semibold text-emerald-300 hover:underline cursor-pointer"
                    >
                      View related management decisions →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* D. BUSINESS ANALYTICS */}
            {activeTab === 'analytics' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Department Comparison Bar Chart */}
                <div className="rounded-2xl border border-slate-800/90 bg-[#131D19]/80 p-5">
                  <h3 className="font-display text-sm font-bold text-white">
                    Department Performance Comparison
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">
                    Performance score vs. target benchmark across departments
                  </p>
                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={DEPARTMENT_PERFORMANCE_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1F2E28" />
                        <XAxis dataKey="department" stroke="#94A3B8" fontSize={10} />
                        <YAxis stroke="#94A3B8" fontSize={11} domain={[70, 100]} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#101815',
                            borderColor: '#334155',
                            borderRadius: '12px',
                            fontSize: '12px',
                          }}
                        />
                        <Bar dataKey="score" name="Score (%)" fill="#34D399" radius={[6, 6, 0, 0]} />
                        <Bar dataKey="target" name="Target (%)" fill="#F59E0B" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Operational Efficiency Trend */}
                <div className="rounded-2xl border border-slate-800/90 bg-[#131D19]/80 p-5">
                  <h3 className="font-display text-sm font-bold text-white">
                    Operational Performance Trend ({dateRange})
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">
                    Historical efficiency index progression across reporting periods
                  </p>
                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={filteredRevenueSeries}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1F2E28" />
                        <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} />
                        <YAxis stroke="#94A3B8" fontSize={11} domain={[80, 96]} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#101815',
                            borderColor: '#334155',
                            borderRadius: '12px',
                            fontSize: '12px',
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="efficiency"
                          name="Efficiency (%)"
                          stroke="#10B981"
                          strokeWidth={3}
                          dot={{ r: 3.5, fill: '#34D399' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Category-Based Analytics */}
                <div className="lg:col-span-2 rounded-2xl border border-slate-800/90 bg-[#131D19]/80 p-5">
                  <h3 className="font-display text-sm font-bold text-white">
                    Category-Based Revenue Distribution (Illustrative)
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {CATEGORY_ANALYTICS_DATA.map((cat) => (
                      <div
                        key={cat.category}
                        className="rounded-xl border border-slate-800 bg-[#0E1512] p-4"
                      >
                        <div className="text-xs text-slate-400">{cat.category}</div>
                        <div className="mt-1 flex items-baseline justify-between">
                          <span className="font-mono-num text-lg font-bold text-white">
                            {formatCurrencyK(cat.value * multiplier)}
                          </span>
                          <span className="font-mono-num text-xs font-semibold text-emerald-300">
                            {cat.share}%
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400"
                            style={{ width: `${cat.share * 1.8}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* E. DECISION MANAGEMENT */}
            {activeTab === 'decisions' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5 space-y-3">
                  <div className="text-xs font-medium text-slate-400 mb-1">
                    Select a management decision record to inspect details:
                  </div>
                  {filteredDecisions.map((dec) => {
                    const active = selectedDecision.id === dec.id;
                    return (
                      <button
                        key={dec.id}
                        type="button"
                        onClick={() => setSelectedDecisionId(dec.id)}
                        className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                          active
                            ? 'border-emerald-400/70 bg-[#182620]'
                            : 'border-slate-800/90 bg-[#131D19]/80 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="font-mono-num text-emerald-300 font-semibold">{dec.id}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 font-semibold ${
                              dec.status === 'Implemented'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : dec.status === 'Approved'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : 'bg-amber-500/15 text-amber-300'
                            }`}
                          >
                            {dec.status}
                          </span>
                        </div>
                        <div className="mt-1.5 text-sm font-bold text-white leading-snug">
                          {dec.title}
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                          <span>KPI: {dec.relatedKpi}</span>
                          <span>Due: {dec.followUpDeadline}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7 rounded-2xl border border-slate-800/90 bg-[#131D19]/85 p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-amber-500/15 border border-amber-400/30 px-2.5 py-1 font-mono-num text-xs font-semibold text-amber-300">
                      {selectedDecision.id} • {selectedDecision.department}
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                      Priority: {selectedDecision.priority}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-extrabold text-white">
                    {selectedDecision.title}
                  </h3>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-[#0E1512] border border-slate-800 p-3.5">
                      <div className="text-[11px] text-slate-400">Related KPI</div>
                      <div className="mt-0.5 text-sm font-semibold text-emerald-300">
                        {selectedDecision.relatedKpi}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#0E1512] border border-slate-800 p-3.5">
                      <div className="text-[11px] text-slate-400">Assigned Owner</div>
                      <div className="mt-0.5 text-sm font-semibold text-white">
                        {selectedDecision.owner}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#0E1512] border border-slate-800 p-3.5">
                      <div className="text-[11px] text-slate-400">Status</div>
                      <div className="mt-0.5 text-sm font-semibold text-emerald-300">
                        {selectedDecision.status}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#0E1512] border border-slate-800 p-3.5">
                      <div className="text-[11px] text-slate-400">Follow-up Deadline</div>
                      <div className="mt-0.5 font-mono-num text-sm font-semibold text-white">
                        {selectedDecision.followUpDeadline}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#0E1512] border border-slate-800 p-4">
                    <div className="text-xs font-semibold text-slate-300">
                      Documented Analytical Findings
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {selectedDecision.findings}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* F. FOLLOW-UP ACTIONS */}
            {activeTab === 'actions' && (
              <div className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Coordinated Follow-up Action Plan
                    </h3>
                    <p className="text-xs text-slate-400">
                      Click any action&apos;s status badge to test status progression in this demo.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['All', 'In Progress', 'Completed', 'Scheduled', 'At Risk'] as const).map(
                      (status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setActionStatusFilter(status)}
                          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                            actionStatusFilter === status
                              ? 'bg-emerald-500 text-[#090D0C] font-semibold'
                              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {status}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredActions.map((act) => (
                    <div
                      key={act.id}
                      className="rounded-2xl border border-slate-800/90 bg-[#131D19]/85 p-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
                    >
                      <div className="space-y-1 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px]">
                          <span className="font-mono-num text-emerald-300 font-semibold">{act.id}</span>
                          <span className="text-slate-500">•</span>
                          <span className="text-slate-300">{act.assignedTeam}</span>
                          <span className="text-slate-500">•</span>
                          <span className="text-amber-300">Linked: {act.decisionId}</span>
                        </div>
                        <div className="text-sm font-semibold text-white">{act.description}</div>
                        <div className="text-xs text-slate-400">
                          Due Date: <span className="font-mono-num text-slate-200">{act.dueDate}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 md:w-72">
                        <div className="flex-1">
                          <div className="flex justify-between text-[11px] mb-1">
                            <span className="text-slate-400">Progress</span>
                            <span className="font-mono-num font-semibold text-white">
                              {act.progress}%
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-300"
                              style={{ width: `${act.progress}%` }}
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCycleActionStatus(act.id)}
                          title="Click to cycle action status"
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border transition-transform hover:scale-105 cursor-pointer ${
                            act.status === 'Completed'
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                              : act.status === 'In Progress'
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                              : act.status === 'At Risk'
                              ? 'bg-rose-500/15 text-rose-300 border-rose-400/30'
                              : 'bg-slate-700/40 text-slate-200 border-slate-600'
                          }`}
                        >
                          {act.status === 'Completed' && <CheckCircle2 className="h-3.5 w-3.5" />}
                          {act.status === 'In Progress' && <Clock className="h-3.5 w-3.5" />}
                          {act.status === 'At Risk' && <AlertTriangle className="h-3.5 w-3.5" />}
                          {act.status}
                        </button>
                      </div>
                    </div>
                  ))}
                  {filteredActions.length === 0 && (
                    <div className="rounded-2xl border border-slate-800 bg-[#131D19]/60 p-8 text-center text-xs text-slate-400">
                      No follow-up actions match the selected department and status filter.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-emerald-600 bg-emerald-600 px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-emerald-500"
          >
            Explore Analitora
            <ArrowRight className="h-4 w-4" />
          </a>
          <p className="text-xs text-slate-600">
            All metrics, datasets, and decision records above are illustrative sample data for
            demonstration purposes.
          </p>
        </div>
      </div>
    </section>
  );
}
