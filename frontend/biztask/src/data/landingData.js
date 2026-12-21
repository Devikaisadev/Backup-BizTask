export const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'How It Works', href: '#how' },
  { label: 'Solutions', href: '#roles' },
  { label: 'Features', href: '#features' },
  { label: 'Contact', href: '#contact' },
];

export const CORE_FEATURES = [
  {
    id: 'tasks',
    title: 'Task & Approval Workflows',
    color: '#CBD9E6',
    description:
      'Route tasks from Super Admin and Admin to Team Leads and Employees with internal QA and optional client sign-off.',
    tag: 'Multi-stage review',
  },
  {
    id: 'attendance',
    title: 'Attendance & Daily Reports',
    color: '#F5D66F',
    description:
      'Verify check-ins with photo and GPS, manage leave and WFH requests, and require daily work reports before checkout.',
    tag: 'Verified check-in',
  },
  {
    id: 'clients',
    title: 'Client Onboarding & Portal',
    color: '#E5D9E9',
    description:
      'Approve onboarding submissions and give clients an isolated portal for work requests, reviews, and invoices.',
    tag: 'Isolated access',
  },
  {
    id: 'pipeline',
    title: 'Sales Pipeline & Meetings',
    color: '#E7DDC5',
    description:
      'Track leads from New to Converted alongside internal, team, and client meetings in list or calendar views.',
    tag: 'CRM & scheduling',
  },
  {
    id: 'calendar',
    title: 'Shared Content Calendar',
    color: '#CBD9E6',
    description:
      'Plan publishing schedules across platforms in one shared calendar with edit access for leads and read-only views for staff and clients.',
    tag: 'Centralized schedule',
  },
  {
    id: 'finance',
    title: 'Invoices & Growth Analytics',
    color: '#F5D66F',
    description:
      'Issue invoices, monitor paid and overdue balances, and measure before-and-after client and business growth.',
    tag: 'Finance & metrics',
  },
];

export const PLATFORM_BENEFITS = [
  {
    title: 'Role-Based Portal Isolation',
    accent: '#E5D9E9',
    description:
      'Each user sees only the modules, team records, and client projects permitted for their authenticated role.',
  },
  {
    title: 'Centralized Operational Data',
    accent: '#CBD9E6',
    description:
      'Tasks, attendance, daily reports, content calendars, and invoices stay synchronized across all five portals.',
  },
  {
    title: 'Structured Accountability',
    accent: '#F5D66F',
    description:
      'Mandatory Team Lead reviews, revision histories, activity logs, and daily report checkout rules keep execution reliable.',
  },
  {
    title: 'Timely Reminders & Alerts',
    accent: '#E7DDC5',
    description:
      'In-app notifications and scheduled daily report reminders surface upcoming deadlines, pending reviews, and overdue items.',
  },
];

export const DASHBOARD_VIEWS = {
  Dashboard: {
    greeting: 'Good morning, Alex!',
    subtitle: "Here's what's happening across your workspace today.",
    kpis: [
      { label: 'Total Projects', value: 24, delta: '6 active teams', color: '#4E7A5A' },
      { label: 'Active Tasks', value: 138, delta: '18 in review', color: '#4E7A5A' },
      { label: 'Team Members', value: 32, delta: '94% present', color: 'var(--muted)' },
      { label: 'Pending Reviews', value: 9, delta: '3 due today', color: '#9A6B1F' },
    ],
  },
};

export const INITIAL_PROJECTS = [
  { name: 'Website Redesign', team: 'Design Team', progress: 72, status: 'On track', color: '#CBD9E6' },
  { name: 'Q1 Client Onboarding', team: 'Ops · Priya', progress: 48, status: 'At risk', color: '#F5D66F' },
  { name: 'Mobile App v2', team: 'Dev Team', progress: 89, status: 'Review', color: '#E5D9E9' },
  { name: 'Annual Report', team: 'Finance', progress: 35, status: 'In progress', color: '#E7DDC5' },
];

export const TASK_BARS = [
  { label: 'To Do', height: 85, count: 46, color: '#CBD9E6' },
  { label: 'In Progress', height: 60, count: 39, color: '#F5D66F' },
  { label: 'Review', height: 40, count: 18, color: '#E5D9E9' },
  { label: 'Done', height: 70, count: 35, color: '#E7DDC5' },
];

export const INITIAL_ACTIVITY = [
  { actor: 'Priya Shah', action: 'assigned “Client brief review” to Dev Team', time: '10:42', color: '#CBD9E6' },
  { actor: 'Marcus Lee', action: 'updated Q1 Client Onboarding to 48%', time: '09:15', color: '#F5D66F' },
  { actor: 'Sara Khan', action: 'submitted deliverable “Mobile UI Final”', time: 'Yesterday', color: '#E5D9E9' },
];

export const HOW_STEPS = [
  {
    num: '01',
    color: '#E5D9E9',
    title: 'Onboard Teams & Clients',
    description:
      'Provision Admin, Team Lead, Employee, and approved Client accounts with role-specific permissions.',
    metricIndex: 0,
  },
  {
    num: '02',
    color: '#F5D66F',
    title: 'Assign & Execute Tasks',
    description:
      'Route tasks from leadership to Team Leads and Employees with clear priorities, deadlines, and checklists.',
    metricIndex: 1,
  },
  {
    num: '03',
    color: '#CBD9E6',
    title: 'Track Attendance & Daily Reports',
    description:
      'Capture verified check-ins, manage leave or WFH requests, and collect daily work reports before checkout.',
    metricIndex: 2,
  },
  {
    num: '04',
    color: '#E7DDC5',
    title: 'Review, Invoice & Grow',
    description:
      'Complete internal and client deliverable approvals, issue invoices, and monitor growth analytics.',
    metricIndex: 3,
  },
];

export const DONUT_SEGMENTS = [
  {
    label: 'TASK EXECUTION',
    pct: '42%',
    value: '138 Active Tasks',
    shortValue: '138 Tasks',
    color: '#F5D66F',
    dashArray: '30.6 69.4',
    dashOffset: '0',
  },
  {
    label: 'CLIENT APPROVALS',
    pct: '22%',
    value: '14 Client Portals',
    shortValue: '14 Clients',
    color: '#E5D9E9',
    dashArray: '18.7 81.3',
    dashOffset: '-30.6',
  },
  {
    label: 'DAILY REPORTS',
    pct: '24%',
    value: '32 Team Members',
    shortValue: '32 Reports',
    color: '#CBD9E6',
    dashArray: '30.6 69.4',
    dashOffset: '-49.3',
  },
  {
    label: 'FINANCE & CONTENT',
    pct: '12%',
    value: '24 Active Projects',
    shortValue: '24 Projects',
    color: '#EFE8F3',
    dashArray: '20 80',
    dashOffset: '-79.9',
  },
];

export const ROLES = [
  {
    id: 'super-admin',
    title: 'Super Admin',
    bg: 'var(--lav)',
    description:
      'Complete operational visibility across employees, teams, clients, finance, analytics, and system activity logs.',
    highlights: ['Full Governance', 'Activity Logs', 'Access Control'],
  },
  {
    id: 'admin',
    title: 'Admin',
    bg: '#E4E1E0',
    description:
      'Manage daily operations, client onboarding approvals, tasks, attendance, invoices, and Team Lead/Employee accounts.',
    highlights: ['Onboarding Review', 'Task Routing', 'Finance & Billing'],
  },
  {
    id: 'team-lead',
    title: 'Team Lead',
    bg: 'var(--blue)',
    description:
      'Assign tasks to team members, review submitted deliverables, monitor attendance, and manage team schedules.',
    highlights: ['Task Delegation', 'Submission QA', 'Team Reports'],
  },
  {
    id: 'employee',
    title: 'Employee',
    bg: 'var(--accent)',
    description:
      'Manage assigned tasks, submit deliverables for review, log daily work reports, and check in with photo and GPS.',
    highlights: ['My Tasks', 'Daily Reports', 'Attendance & Leave'],
  },
  {
    id: 'client',
    title: 'Client',
    bg: 'var(--sand)',
    description:
      'Follow project progress, submit new work requests, review deliverables, view invoices, and track growth metrics.',
    highlights: ['Work Requests', 'Deliverable Sign-off', 'Invoices & Growth'],
  },
];

export const FAQS = [
  {
    q: 'What is BizTask?',
    a: 'BizTask is a centralized business management platform built for BizLeap to unify tasks, teams, attendance, client approvals, content schedules, and finance.',
  },
  {
    q: 'How do the five portals work together?',
    a: 'Super Admin, Admin, Team Lead, Employee, and Client portals share one synchronized data model while enforcing strict role-based permissions.',
  },
  {
    q: 'How are employee check-ins and daily reports connected?',
    a: 'Employees check in with a live photo and GPS location, and checkout stays locked until their daily work report is submitted.',
  },
  {
    q: 'Can clients view internal notes or other clients?',
    a: 'No. Client access is strictly isolated to their own approved projects, deliverables requiring client review, issued invoices, and growth metrics.',
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Platform',
    links: [
      { label: 'Core Features', href: '#features' },
      { label: 'How It Works', href: '#how' },
      { label: 'Role Solutions', href: '#roles' },
      { label: 'Benefits', href: '#benefits' },
    ],
  },
  {
    heading: 'Portals',
    links: [
      { label: 'Super Admin & Admin', href: '#roles' },
      { label: 'Team Lead & Employee', href: '#roles' },
      { label: 'Client Portal', href: '#roles' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact', href: '#contact' },
    ],
  },
];
