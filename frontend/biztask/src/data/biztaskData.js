export const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'How It Works', href: '#how' },
  { label: 'Solutions', href: '#roles' },
  { label: 'Features', href: '#dashboard-preview' },
  { label: 'Contact', href: '#faq' },
];

export const DASHBOARD_VIEWS = {
  Dashboard: {
    greeting: 'Good morning, Alex!',
    subtitle: "Here's what's happening across your workspace today.",
    kpis: [
      { label: 'Total Projects', value: 24, delta: '▲ 4 this month', color: '#4E7A5A' },
      { label: 'Active Tasks', value: 138, delta: '▲ 12 this week', color: '#4E7A5A' },
      { label: 'Team Members', value: 32, delta: '6 teams', color: '#6B6B68' },
      { label: 'Pending Reviews', value: 9, delta: '3 due today', color: '#9A6B1F' },
    ],
  },
  Projects: {
    greeting: 'Active Projects',
    subtitle: 'Track timelines, ownership, and milestone health across teams.',
    kpis: [
      { label: 'On Track', value: 16, delta: '67% healthy', color: '#4E7A5A' },
      { label: 'In Review', value: 5, delta: '2 client ready', color: '#6B6B68' },
      { label: 'At Risk', value: 3, delta: 'Needs attention', color: '#9A6B1F' },
      { label: 'Delivered', value: 42, delta: '▲ 8 this quarter', color: '#4E7A5A' },
    ],
  },
  Tasks: {
    greeting: 'Workspace Tasks',
    subtitle: 'Assign priorities, clear blockers, and monitor daily throughput.',
    kpis: [
      { label: 'To Do', value: 46, delta: '14 high priority', color: '#6B6B68' },
      { label: 'In Progress', value: 39, delta: 'Across 6 teams', color: '#4E7A5A' },
      { label: 'In Review', value: 18, delta: '9 awaiting sign-off', color: '#9A6B1F' },
      { label: 'Completed', value: 35, delta: '▲ 18% vs last wk', color: '#4E7A5A' },
    ],
  },
  'Team Members': {
    greeting: 'People & Teams',
    subtitle: 'See workload balance, active leads, and team availability.',
    kpis: [
      { label: 'Team Leads', value: 6, delta: 'All active', color: '#4E7A5A' },
      { label: 'Employees', value: 26, delta: '94% capacity', color: '#6B6B68' },
      { label: 'Open Check-ins', value: 4, delta: 'Due at 4 PM', color: '#9A6B1F' },
      { label: 'Avg Velocity', value: 92, delta: '% sprint score', color: '#4E7A5A' },
    ],
  },
  Clients: {
    greeting: 'Client Portals',
    subtitle: 'Keep clients aligned with shared milestones and deliverable reviews.',
    kpis: [
      { label: 'Active Clients', value: 14, delta: '▲ 2 onboarded', color: '#4E7A5A' },
      { label: 'Shared Portals', value: 14, delta: '100% synced', color: '#4E7A5A' },
      { label: 'Feedback Loops', value: 7, delta: '3 unread notes', color: '#9A6B1F' },
      { label: 'CSAT Score', value: 98, delta: '% satisfaction', color: '#4E7A5A' },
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
    title: 'Create Your Workspace',
    description:
      'Set up your business workspace, configure your preferences and invite your team to get started.',
    metricIndex: 0,
  },
  {
    num: '02',
    color: '#F5D66F',
    title: 'Organize Your Projects',
    description:
      'Create projects, define responsibilities and structure your workflow to keep everything on track.',
    metricIndex: 1,
  },
  {
    num: '03',
    color: '#CBD9E6',
    title: 'Connect Your Team & Clients',
    description:
      'Bring employees, team leads and clients together through dedicated experiences and shared updates.',
    metricIndex: 2,
  },
  {
    num: '04',
    color: '#E7DDC5',
    title: 'Track Progress & Deliver',
    description:
      'Monitor performance, review deliverables and stay informed about every important milestone.',
    metricIndex: 3,
  },
];

export const DONUT_SEGMENTS = [
  {
    label: 'SOCIAL MEDIA ADVERTISING',
    pct: '46%',
    value: '2,653 Products',
    shortValue: '2,653',
    color: '#F5D66F',
    dashArray: '30.6 69.4',
    dashOffset: '0',
  },
  {
    label: 'PERSONAL SALES',
    pct: '28%',
    value: '297 Products',
    shortValue: '297',
    color: '#E5D9E9',
    dashArray: '18.7 81.3',
    dashOffset: '-30.6',
  },
  {
    label: 'REFERRAL PARTNER',
    pct: '46%',
    value: '2,973 Products',
    shortValue: '2,973',
    color: '#CBD9E6',
    dashArray: '30.6 69.4',
    dashOffset: '-49.3',
  },
  {
    label: 'BRAND REPRESENTATIVE',
    pct: '30%',
    value: '973 Products',
    shortValue: '973',
    color: '#EFE8F3',
    dashArray: '20 80',
    dashOffset: '-79.9',
  },
];

export const ROLES = [
  {
    id: 'super-admin',
    title: 'Super Admin',
    bg: '#E5D9E9',
    description:
      'Get complete visibility and control over the platform, business operations and system-wide activities.',
    highlights: ['Global Governance', 'Audit Trails', 'Org Permissions'],
  },
  {
    id: 'admin',
    title: 'Admin',
    bg: '#E4E1E0',
    description:
      'Manage projects, employees, clients and everyday business operations from one centralized workspace.',
    highlights: ['Project Setup', 'Resource Allocation', 'Client Billing'],
  },
  {
    id: 'team-lead',
    title: 'Team Lead',
    bg: '#CBD9E6',
    description:
      'Coordinate your team, distribute responsibilities and monitor project execution and deliverables.',
    highlights: ['Sprint Planning', 'Task Delegation', 'Deliverable QA'],
  },
  {
    id: 'employee',
    title: 'Employee',
    bg: '#F5D66F',
    description:
      'Stay organized with assigned tasks, daily reports, deadlines and team collaboration.',
    highlights: ['My Task Queue', 'Daily Check-ins', 'Due-Date Focus'],
  },
  {
    id: 'client',
    title: 'Client',
    bg: '#E7DDC5',
    description:
      'Stay informed about project progress, review deliverables, share feedback and collaborate with your team.',
    highlights: ['Live Milestones', 'Approval Sign-off', 'Direct Feedback'],
  },
];

export const FAQS = [
  {
    q: 'What is BizTask?',
    a: 'BizTask is a business and project management platform developed under BizLeap. It brings your team, projects, tasks and clients into one shared workspace.',
  },
  {
    q: 'Who can use BizTask?',
    a: 'Every role in your organization has its own space: Super Admins, Admins, Team Leads, Employees and Clients, each with the view that fits their responsibilities.',
  },
  {
    q: 'How do I get started?',
    a: 'Create your workspace, configure your preferences and invite your team. From there you can organize projects and start assigning tasks.',
  },
  {
    q: 'Can clients follow their projects?',
    a: 'Yes. Clients have a dedicated experience where they can follow project progress, review deliverables and share feedback with your team.',
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Products',
    links: [
      { label: 'Features', href: '#dashboard-preview' },
      { label: 'Solutions', href: '#roles' },
      { label: 'How It Works', href: '#how' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '#top' },
      { label: 'Contact', href: '#faq' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy', href: '#faq' },
      { label: 'Terms', href: '#faq' },
      { label: 'Cookies', href: '#faq' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Instagram', href: '#top' },
      { label: 'Email', href: '#top' },
    ],
  },
];
