export type DepartmentFilter =
  | 'All Departments'
  | 'Executive'
  | 'Finance'
  | 'Sales & Marketing'
  | 'Operations'
  | 'Customer Success'
  | 'IT & Data';

export type DateRangeFilter = 'Last 30 Days' | 'Q1 2026' | 'Q2 2026' | 'Full Year';

export interface DatasetItem {
  id: string;
  name: string;
  category: 'Financial' | 'Commercial' | 'Operational' | 'Customer' | 'Governance';
  department: Exclude<DepartmentFilter, 'All Departments'>;
  lastUpdated: string;
  recordCount: number;
  status: 'Active' | 'Reviewed' | 'Pending Validation';
  sourceRef: string;
}

export interface KpiItem {
  id: string;
  name: string;
  category: string;
  department: Exclude<DepartmentFilter, 'All Departments'>;
  value: string;
  numericValue: number;
  target: string;
  targetNumeric: number;
  progress: number;
  delta: string;
  status: 'On Track' | 'Exceeding' | 'Needs Review';
  summary: string;
  history: { period: string; actual: number; target: number }[];
}

export interface DecisionRecord {
  id: string;
  title: string;
  relatedKpi: string;
  department: Exclude<DepartmentFilter, 'All Departments'>;
  owner: string;
  priority: 'High' | 'Medium' | 'Standard';
  status: 'Approved' | 'In Review' | 'Implemented';
  followUpDeadline: string;
  findings: string;
  recordedDate: string;
}

export interface FollowUpAction {
  id: string;
  description: string;
  assignedTeam: string;
  department: Exclude<DepartmentFilter, 'All Departments'>;
  dueDate: string;
  progress: number;
  status: 'Completed' | 'In Progress' | 'Scheduled' | 'At Risk';
  decisionId: string;
}

export const DEPARTMENTS: DepartmentFilter[] = [
  'All Departments',
  'Executive',
  'Finance',
  'Sales & Marketing',
  'Operations',
  'Customer Success',
  'IT & Data',
];

export const DATE_RANGES: DateRangeFilter[] = [
  'Last 30 Days',
  'Q1 2026',
  'Q2 2026',
  'Full Year',
];

export const RANGE_MULTIPLIERS: Record<DateRangeFilter, number> = {
  'Last 30 Days': 0.28,
  'Q1 2026': 0.72,
  'Q2 2026': 0.84,
  'Full Year': 1.0,
};

export const DEPARTMENT_MULTIPLIERS: Record<DepartmentFilter, number> = {
  'All Departments': 1.0,
  Executive: 0.94,
  Finance: 0.42,
  'Sales & Marketing': 0.56,
  Operations: 0.48,
  'Customer Success': 0.34,
  'IT & Data': 0.26,
};

export const DEMO_DATASETS: DatasetItem[] = [
  {
    id: 'DS-101',
    name: 'Consolidated General Ledger',
    category: 'Financial',
    department: 'Finance',
    lastUpdated: '2026-12-05',
    recordCount: 184200,
    status: 'Active',
    sourceRef: 'ERP Finance Export',
  },
  {
    id: 'DS-102',
    name: 'Regional Sales Pipeline & Orders',
    category: 'Commercial',
    department: 'Sales & Marketing',
    lastUpdated: '2026-12-06',
    recordCount: 92450,
    status: 'Active',
    sourceRef: 'CRM Workspace Sync',
  },
  {
    id: 'DS-103',
    name: 'Supply Chain & Fulfillment Logs',
    category: 'Operational',
    department: 'Operations',
    lastUpdated: '2026-12-04',
    recordCount: 312800,
    status: 'Reviewed',
    sourceRef: 'Operations Registry',
  },
  {
    id: 'DS-104',
    name: 'Enterprise Account Retention Ledger',
    category: 'Customer',
    department: 'Customer Success',
    lastUpdated: '2026-12-06',
    recordCount: 41600,
    status: 'Active',
    sourceRef: 'Account Directory',
  },
  {
    id: 'DS-105',
    name: 'Quarterly Board KPI Rollup',
    category: 'Governance',
    department: 'Executive',
    lastUpdated: '2026-12-03',
    recordCount: 12480,
    status: 'Reviewed',
    sourceRef: 'Executive Reporting Pack',
  },
  {
    id: 'DS-106',
    name: 'Departmental Infrastructure Spend',
    category: 'Financial',
    department: 'IT & Data',
    lastUpdated: '2026-12-01',
    recordCount: 28900,
    status: 'Pending Validation',
    sourceRef: 'Cost Center Workbook',
  },
  {
    id: 'DS-107',
    name: 'Campaign Attribution & Lead Funnel',
    category: 'Commercial',
    department: 'Sales & Marketing',
    lastUpdated: '2026-12-05',
    recordCount: 147320,
    status: 'Active',
    sourceRef: 'Marketing Analytics Sheet',
  },
];

export const DEMO_KPIS: KpiItem[] = [
  {
    id: 'kpi-rev',
    name: 'Revenue Growth',
    category: 'Financial Performance',
    department: 'Finance',
    value: '+18.4%',
    numericValue: 18.4,
    target: '+15.0%',
    targetNumeric: 15.0,
    progress: 94,
    delta: '+3.4 pts vs target',
    status: 'Exceeding',
    summary:
      'Year-over-year recurring and enterprise contract expansion tracked across consolidated regional ledgers.',
    history: [
      { period: 'Jul', actual: 12.1, target: 13.0 },
      { period: 'Aug', actual: 13.8, target: 13.5 },
      { period: 'Sep', actual: 15.2, target: 14.0 },
      { period: 'Oct', actual: 16.4, target: 14.5 },
      { period: 'Nov', actual: 17.6, target: 15.0 },
      { period: 'Dec', actual: 18.4, target: 15.0 },
    ],
  },
  {
    id: 'kpi-ret',
    name: 'Customer Retention',
    category: 'Account Health',
    department: 'Customer Success',
    value: '94.2%',
    numericValue: 94.2,
    target: '93.0%',
    targetNumeric: 93.0,
    progress: 96,
    delta: '+1.2% vs target',
    status: 'Exceeding',
    summary:
      'Net annual account retention across enterprise and mid-market cohorts monitored monthly.',
    history: [
      { period: 'Jul', actual: 91.8, target: 92.5 },
      { period: 'Aug', actual: 92.4, target: 92.5 },
      { period: 'Sep', actual: 93.0, target: 93.0 },
      { period: 'Oct', actual: 93.5, target: 93.0 },
      { period: 'Nov', actual: 93.9, target: 93.0 },
      { period: 'Dec', actual: 94.2, target: 93.0 },
    ],
  },
  {
    id: 'kpi-ops',
    name: 'Operational Efficiency',
    category: 'Operations',
    department: 'Operations',
    value: '89.6%',
    numericValue: 89.6,
    target: '90.0%',
    targetNumeric: 90.0,
    progress: 89,
    delta: '-0.4 pts vs target',
    status: 'On Track',
    summary:
      'Composite index measuring on-time fulfillment, resource utilization, and cross-team SLA adherence.',
    history: [
      { period: 'Jul', actual: 85.4, target: 88.0 },
      { period: 'Aug', actual: 86.7, target: 88.5 },
      { period: 'Sep', actual: 87.9, target: 89.0 },
      { period: 'Oct', actual: 88.5, target: 89.5 },
      { period: 'Nov', actual: 89.1, target: 90.0 },
      { period: 'Dec', actual: 89.6, target: 90.0 },
    ],
  },
  {
    id: 'kpi-sales',
    name: 'Sales Performance',
    category: 'Commercial',
    department: 'Sales & Marketing',
    value: '92.8%',
    numericValue: 92.8,
    target: '90.0%',
    targetNumeric: 90.0,
    progress: 93,
    delta: '+2.8% quota attainment',
    status: 'Exceeding',
    summary:
      'Quarterly pipeline conversion rate and regional quota attainment across enterprise account teams.',
    history: [
      { period: 'Jul', actual: 86.0, target: 88.0 },
      { period: 'Aug', actual: 88.2, target: 88.5 },
      { period: 'Sep', actual: 89.5, target: 89.0 },
      { period: 'Oct', actual: 90.4, target: 89.5 },
      { period: 'Nov', actual: 91.7, target: 90.0 },
      { period: 'Dec', actual: 92.8, target: 90.0 },
    ],
  },
  {
    id: 'kpi-exp',
    name: 'Expense Management',
    category: 'Cost Discipline',
    department: 'Finance',
    value: '96.4%',
    numericValue: 96.4,
    target: '98.0%',
    targetNumeric: 98.0,
    progress: 78,
    delta: '-1.6 pts budget adherence',
    status: 'Needs Review',
    summary:
      'Variance tracking between approved departmental operating budgets and recorded actual expenditures.',
    history: [
      { period: 'Jul', actual: 97.8, target: 98.0 },
      { period: 'Aug', actual: 97.4, target: 98.0 },
      { period: 'Sep', actual: 97.1, target: 98.0 },
      { period: 'Oct', actual: 96.8, target: 98.0 },
      { period: 'Nov', actual: 96.5, target: 98.0 },
      { period: 'Dec', actual: 96.4, target: 98.0 },
    ],
  },
];

export const MONTHLY_REVENUE_SERIES = [
  { month: 'Jan', revenue: 168, expenses: 112, efficiency: 84 },
  { month: 'Feb', revenue: 176, expenses: 115, efficiency: 85 },
  { month: 'Mar', revenue: 189, expenses: 119, efficiency: 86 },
  { month: 'Apr', revenue: 194, expenses: 121, efficiency: 87 },
  { month: 'May', revenue: 205, expenses: 125, efficiency: 88 },
  { month: 'Jun', revenue: 214, expenses: 127, efficiency: 89 },
  { month: 'Jul', revenue: 219, expenses: 130, efficiency: 89 },
  { month: 'Aug', revenue: 228, expenses: 132, efficiency: 90 },
  { month: 'Sep', revenue: 236, expenses: 135, efficiency: 91 },
  { month: 'Oct', revenue: 245, expenses: 138, efficiency: 91 },
  { month: 'Nov', revenue: 254, expenses: 141, efficiency: 92 },
  { month: 'Dec', revenue: 268, expenses: 144, efficiency: 93 },
];

export const DEPARTMENT_PERFORMANCE_DATA = [
  { department: 'Executive', score: 94, target: 90, budgetUsed: 88 },
  { department: 'Finance', score: 92, target: 90, budgetUsed: 91 },
  { department: 'Sales & Mktg', score: 93, target: 88, budgetUsed: 94 },
  { department: 'Operations', score: 89, target: 90, budgetUsed: 86 },
  { department: 'Customer', score: 95, target: 92, budgetUsed: 82 },
  { department: 'IT & Data', score: 88, target: 88, budgetUsed: 95 },
];

export const CATEGORY_ANALYTICS_DATA = [
  { category: 'Enterprise Subscriptions', value: 1180, share: 49 },
  { category: 'Advisory & Onboarding', value: 480, share: 20 },
  { category: 'Departmental Workspaces', value: 432, share: 18 },
  { category: 'Governance Modules', value: 308, share: 13 },
];

export const DEMO_DECISIONS: DecisionRecord[] = [
  {
    id: 'DEC-204',
    title: 'Reallocate Q1 Regional Marketing Spend to High-Retention Segments',
    relatedKpi: 'Sales Performance',
    department: 'Sales & Marketing',
    owner: 'VP of Revenue Operations',
    priority: 'High',
    status: 'Approved',
    followUpDeadline: '2026-12-22',
    recordedDate: '2026-12-02',
    findings:
      'Cohort comparison showed 1.4x higher 12-month retention among mid-enterprise accounts onboarded with structured KPI templates.',
  },
  {
    id: 'DEC-205',
    title: 'Standardize Monthly Cost-Center Variance Reviews Across Operations',
    relatedKpi: 'Expense Management',
    department: 'Finance',
    owner: 'Director of FP&A',
    priority: 'High',
    status: 'In Review',
    followUpDeadline: '2026-12-18',
    recordedDate: '2026-12-04',
    findings:
      'Expense adherence dipped 1.6 pts below target due to overlapping vendor renewals across three regional teams.',
  },
  {
    id: 'DEC-206',
    title: 'Consolidate Fulfillment SLA Dashboards into Unified Operations View',
    relatedKpi: 'Operational Efficiency',
    department: 'Operations',
    owner: 'Head of Operations',
    priority: 'Medium',
    status: 'Implemented',
    followUpDeadline: '2026-12-15',
    recordedDate: '2026-11-26',
    findings:
      'Unifying warehouse and regional logistics metrics reduced weekly reporting preparation time and surfaced bottleneck hubs.',
  },
  {
    id: 'DEC-207',
    title: 'Launch Quarterly Executive Health Reviews for Strategic Accounts',
    relatedKpi: 'Customer Retention',
    department: 'Customer Success',
    owner: 'Customer Success Lead',
    priority: 'Medium',
    status: 'Approved',
    followUpDeadline: '2026-12-29',
    recordedDate: '2026-12-01',
    findings:
      'Accounts with documented quarterly metric reviews demonstrated 4.2% higher annual renewal consistency.',
  },
];

export const DEMO_ACTIONS: FollowUpAction[] = [
  {
    id: 'ACT-401',
    description: 'Publish revised Q1 regional budget allocation worksheet',
    assignedTeam: 'Revenue Analytics Team',
    department: 'Sales & Marketing',
    dueDate: '2026-12-19',
    progress: 75,
    status: 'In Progress',
    decisionId: 'DEC-204',
  },
  {
    id: 'ACT-402',
    description: 'Audit overlapping software & infrastructure vendor contracts',
    assignedTeam: 'Finance & Procurement',
    department: 'Finance',
    dueDate: '2026-12-16',
    progress: 45,
    status: 'At Risk',
    decisionId: 'DEC-205',
  },
  {
    id: 'ACT-403',
    description: 'Verify unified SLA KPI thresholds with regional managers',
    assignedTeam: 'Operations Planning',
    department: 'Operations',
    dueDate: '2026-12-12',
    progress: 100,
    status: 'Completed',
    decisionId: 'DEC-206',
  },
  {
    id: 'ACT-404',
    description: 'Prepare executive KPI review pack for top 25 enterprise accounts',
    assignedTeam: 'Customer Success Ops',
    department: 'Customer Success',
    dueDate: '2026-12-27',
    progress: 30,
    status: 'Scheduled',
    decisionId: 'DEC-207',
  },
  {
    id: 'ACT-405',
    description: 'Validate data governance tags on Q4 departmental datasets',
    assignedTeam: 'IT & Data Stewardship',
    department: 'IT & Data',
    dueDate: '2026-12-21',
    progress: 65,
    status: 'In Progress',
    decisionId: 'DEC-205',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is Analitora?',
    answer:
      'Analitora is an enterprise business intelligence and analytics platform designed to help organizations consolidate business information, evaluate operational performance, manage key performance indicators, and coordinate data-informed decisions.',
  },
  {
    question: 'Does Analitora use autonomous AI decision execution or automated predictions?',
    answer:
      'No. Analitora focuses on structured enterprise data management and configurable analytical workflows. It supports teams in reviewing business information, identifying performance variations, preparing reports, and coordinating follow-up actions with full human oversight—without assuming autonomous AI decision execution.',
  },
  {
    question: 'How does Analitora solve fragmented spreadsheets and departmental reporting?',
    answer:
      'Analitora provides a single centralized workspace where organizations consolidate business datasets, organizational records, and operational information—maintaining consistent KPI definitions and shared performance visibility across departments.',
  },
  {
    question: 'Who is Analitora designed for?',
    answer:
      'Analitora is built for business executives, owners, and senior management teams; business intelligence and data analysts; and department managers and enterprise operations teams.',
  },
  {
    question: 'Can I configure custom KPIs and analytical workflows?',
    answer:
      'Yes. Teams can configure custom business KPIs, define performance targets, categorize metrics by department, and maintain repeatable performance reporting workflows.',
  },
  {
    question: 'Can different departments have separate dashboards?',
    answer:
      'Yes. Department managers and operational teams can maintain tailored departmental dashboards while rolling up consistent metrics into consolidated executive reporting.',
  },
  {
    question: 'How does Analitora support historical performance and variation review?',
    answer:
      'Analitora tracks historical KPI values, monthly and quarterly performance series, and target benchmarks so analysts and managers can identify performance variations and prepare structured reports.',
  },
  {
    question: 'Can I document management decisions and follow-up actions?',
    answer:
      'Yes. Analitora includes dedicated Decision Management and Follow-up Action workspaces where teams record analytical findings, document management decisions, assign owners and deadlines, and track completion progress.',
  },
  {
    question: 'Does the platform support multiple users and enterprise governance?',
    answer:
      'Yes. Subscription tiers scale from small teams to multi-department enterprise packages with role-appropriate access, advanced governance controls, and expanded reporting capabilities.',
  },
  {
    question: 'Can I customize dashboards and export reports?',
    answer:
      'Yes. Professional and Enterprise tiers support advanced dashboard customization, department-level analytics, and exportable reporting packs for operational and executive reviews.',
  },
];
