/**
 * Centralized Client Management & Google Forms Onboarding mock data.
 * Connected with Task Management (`cli-1`..`cli-4`), Team Management (`team-1`..`team-8`),
 * and Employee Management records.
 *
 * Prepared for future REST API + Google Sheets/Forms sync integration.
 * Client isolation, account provisioning, and email delivery must be enforced by the backend.
 */

export const CLIENT_INDUSTRIES = [
  'Retail & E-Commerce',
  'Logistics & Supply Chain',
  'Healthcare & Wellness',
  'Financial Services',
  'EdTech',
  'Hospitality',
  'Manufacturing',
];

export const CLIENT_SERVICES = [
  'Brand Identity',
  'Social Media',
  'SEO & Content',
  'Paid Ads',
  'Lead Generation',
  'Portal & Ops Setup',
];

export const CLIENT_ACCOUNT_STATUSES = ['Active', 'Inactive'];
export const ONBOARDING_APPROVAL_STATUSES = ['Pending', 'Approved', 'Rejected'];

export const CLIENT_PROJECTS_MOCK = [
  {
    id: 'prj-1',
    clientId: 'cli-1',
    name: 'Q4 Brand Campaign Rollout',
    teamId: 'team-1',
    teamName: 'Brand Studio',
    status: 'In Progress',
    progress: 82,
    deadline: '2026-12-21',
  },
  {
    id: 'prj-5',
    clientId: 'cli-1',
    name: 'Holiday Lookbook Launch',
    teamId: 'team-1',
    teamName: 'Brand Studio',
    status: 'In Progress',
    progress: 64,
    deadline: '2026-12-29',
  },
  {
    id: 'prj-2',
    clientId: 'cli-2',
    name: 'Client Portal Onboarding Sync',
    teamId: 'team-4',
    teamName: 'Client Onboarding',
    status: 'In Progress',
    progress: 68,
    deadline: '2026-12-23',
  },
  {
    id: 'prj-3',
    clientId: 'cli-3',
    name: 'SEO & Growth Retainer',
    teamId: 'team-5',
    teamName: 'SEO & Growth',
    status: 'In Progress',
    progress: 54,
    deadline: '2026-12-25',
  },
  {
    id: 'prj-6',
    clientId: 'cli-4',
    name: 'Q1 Lead Funnel Setup',
    teamId: 'team-7',
    teamName: 'Enterprise Sales',
    status: 'Planning',
    progress: 40,
    deadline: '2027-01-12',
  },
  {
    id: 'prj-7',
    clientId: 'cli-5',
    name: 'Campus Cohort Launch',
    teamId: 'team-5',
    teamName: 'SEO & Growth',
    status: 'Completed',
    progress: 100,
    deadline: '2026-11-30',
  },
];

export const CLIENT_INVOICES_MOCK = {
  'cli-1': [
    { id: 'INV-2041', date: '2026-11-01', amount: '₹1,45,000', dueDate: '2026-11-15', status: 'Overdue' },
    { id: 'INV-2058', date: '2026-12-01', amount: '₹1,45,000', dueDate: '2026-12-20', status: 'Issued' },
  ],
  'cli-2': [
    { id: 'INV-2049', date: '2026-11-18', amount: '₹95,000', dueDate: '2026-12-03', status: 'Paid' },
    { id: 'INV-2062', date: '2026-12-10', amount: '₹85,000', dueDate: '2026-12-25', status: 'Partially Paid' },
  ],
  'cli-3': [
    { id: 'INV-2051', date: '2026-11-25', amount: '₹1,10,000', dueDate: '2026-12-10', status: 'Paid' },
  ],
  'cli-4': [
    { id: 'INV-2065', date: '2026-12-12', amount: '₹1,25,000', dueDate: '2026-12-27', status: 'Issued' },
  ],
  'cli-5': [
    { id: 'INV-2034', date: '2026-10-20', amount: '₹78,000', dueDate: '2026-11-04', status: 'Paid' },
  ],
};

export const CLIENT_GROWTH_MOCK = {
  'cli-1': {
    summary: {
      metricLabel: 'Qualified Store Visits / Mo',
      beforeValue: '18,400',
      afterValue: '29,600',
      deltaLabel: '+60.9%',
      secondaryLabel: 'Campaign Conversion Rate',
      secondaryBefore: '2.1%',
      secondaryAfter: '3.4%',
    },
    periods: {
      month: {
        title: 'Monthly Growth (Visits in K)',
        rangeLabel: 'Nov – Dec 2026',
        series: [
          { label: 'Wk 1', before: 18.4, after: 22.1 },
          { label: 'Wk 2', before: 19.0, after: 24.8 },
          { label: 'Wk 3', before: 18.8, after: 27.2 },
          { label: 'Wk 4', before: 19.2, after: 29.6 },
        ],
      },
      quarter: {
        title: 'Quarterly Growth (Visits in K)',
        rangeLabel: 'Oct – Dec 2026',
        series: [
          { label: 'Oct', before: 17.5, after: 21.4 },
          { label: 'Nov', before: 18.4, after: 25.6 },
          { label: 'Dec', before: 18.9, after: 29.6 },
        ],
      },
      year: {
        title: 'Annual Growth (Visits in K)',
        rangeLabel: 'H1 vs H2 2026',
        series: [
          { label: 'Q1', before: 14.2, after: 16.0 },
          { label: 'Q2', before: 15.8, after: 19.5 },
          { label: 'Q3', before: 17.1, after: 24.2 },
          { label: 'Q4', before: 18.4, after: 29.6 },
        ],
      },
    },
  },
  'cli-3': {
    summary: {
      metricLabel: 'Organic Patient Inquiries / Mo',
      beforeValue: '420',
      afterValue: '695',
      deltaLabel: '+65.5%',
      secondaryLabel: 'Organic Search Impressions',
      secondaryBefore: '41K',
      secondaryAfter: '78K',
    },
    periods: {
      month: {
        title: 'Monthly Inquiries',
        rangeLabel: 'Dec 2026',
        series: [
          { label: 'Wk 1', before: 102, after: 158 },
          { label: 'Wk 2', before: 105, after: 169 },
          { label: 'Wk 3', before: 108, after: 178 },
          { label: 'Wk 4', before: 105, after: 190 },
        ],
      },
      quarter: {
        title: 'Quarterly Inquiries',
        rangeLabel: 'Oct – Dec 2026',
        series: [
          { label: 'Oct', before: 390, after: 510 },
          { label: 'Nov', before: 410, after: 615 },
          { label: 'Dec', before: 420, after: 695 },
        ],
      },
      year: {
        title: 'Annual Inquiries',
        rangeLabel: '2026 Quarters',
        series: [
          { label: 'Q1', before: 310, after: 360 },
          { label: 'Q2', before: 345, after: 440 },
          { label: 'Q3', before: 380, after: 550 },
          { label: 'Q4', before: 420, after: 695 },
        ],
      },
    },
  },
};

export const INITIAL_CLIENTS = [
  {
    id: 'cli-1',
    clientCode: 'CL-1001',
    companyName: 'Northstar Retail',
    initials: 'NR',
    primaryContact: 'Ritika Malhotra',
    email: 'ritika@northstarretail.in',
    phone: '+91 98111 45001',
    industry: 'Retail & E-Commerce',
    website: 'https://northstarretail.in',
    services: ['Brand Identity', 'Social Media', 'Paid Ads'],
    assignedTeamId: 'team-1',
    onboardingDate: '2025-04-12',
    status: 'Active',
    notes: 'Requires client approval on all festive campaign deliverables.',
    activities: [
      { id: 'ca-1', type: 'Client Approval', text: 'Approved Q4 Brand Campaign milestone deliverables.', timestamp: 'Today · 12:15 PM' },
      { id: 'ca-2', type: 'Work Request', text: 'Requested Holiday Lookbook storyboards.', timestamp: 'Dec 16, 2026' },
    ],
  },
  {
    id: 'cli-2',
    clientCode: 'CL-1002',
    companyName: 'Verve Logistics',
    initials: 'VL',
    primaryContact: 'Sandeep Kulkarni',
    email: 'sandeep@vervelogistics.com',
    phone: '+91 98220 77812',
    industry: 'Logistics & Supply Chain',
    website: 'https://vervelogistics.com',
    services: ['Portal & Ops Setup', 'Lead Generation'],
    assignedTeamId: 'team-4',
    onboardingDate: '2025-07-03',
    status: 'Active',
    notes: 'Google Forms onboarding data synced cleanly via workspace pipeline.',
    activities: [
      { id: 'ca-3', type: 'Project Update', text: 'Onboarding verification report moved to Internal Review.', timestamp: 'Dec 16, 2026' },
    ],
  },
  {
    id: 'cli-3',
    clientCode: 'CL-1003',
    companyName: 'Harbor Health',
    initials: 'HH',
    primaryContact: 'Dr. Meenal Joshi',
    email: 'meenal@harborhealth.org',
    phone: '+91 98330 61209',
    industry: 'Healthcare & Wellness',
    website: 'https://harborhealth.org',
    services: ['SEO & Content', 'Social Media'],
    assignedTeamId: 'team-5',
    onboardingDate: '2025-02-19',
    status: 'Active',
    notes: 'Medical compliance copy requires client review prior to publishing.',
    activities: [
      { id: 'ca-4', type: 'Client Approval', text: 'Requested copy revision on TSK-1045 section 3.', timestamp: 'Dec 16, 2026' },
      { id: 'ca-5', type: 'Client Approval', text: 'Approved November Growth Summary report.', timestamp: 'Dec 15, 2026' },
    ],
  },
  {
    id: 'cli-4',
    clientCode: 'CL-1004',
    companyName: 'Apex FinServe',
    initials: 'AF',
    primaryContact: 'Nikhil Bansal',
    email: 'nikhil@apexfinserve.in',
    phone: '+91 98450 23190',
    industry: 'Financial Services',
    website: 'https://apexfinserve.in',
    services: ['Lead Generation', 'Paid Ads'],
    assignedTeamId: 'team-7',
    onboardingDate: '2025-10-08',
    status: 'Active',
    notes: 'Q1 Lead Funnel setup underway with Enterprise Sales.',
    activities: [
      { id: 'ca-6', type: 'Project Update', text: 'Q1 pipeline stage automation spec submitted.', timestamp: 'Today · 11:20 AM' },
    ],
  },
  {
    id: 'cli-5',
    clientCode: 'CL-1005',
    companyName: 'Meridian EdTech',
    initials: 'ME',
    primaryContact: 'Aditi Rao',
    email: 'aditi@meridianed.io',
    phone: '+91 98192 55410',
    industry: 'EdTech',
    website: 'https://meridianed.io',
    services: ['SEO & Content', 'Lead Generation'],
    assignedTeamId: 'team-5',
    onboardingDate: '2025-01-25',
    status: 'Active',
    notes: 'Campus Cohort Launch completed; preparing Q1 renewal.',
    activities: [
      { id: 'ca-7', type: 'Project Update', text: 'Campus Cohort Launch marked 100% Completed.', timestamp: 'Nov 30, 2026' },
    ],
  },
  {
    id: 'cli-6',
    clientCode: 'CL-1006',
    companyName: 'Crest Hospitality',
    initials: 'CH',
    primaryContact: 'Varun Oberoi',
    email: 'varun@cresthotels.in',
    phone: '+91 98207 34918',
    industry: 'Hospitality',
    website: 'https://cresthotels.in',
    services: ['Brand Identity', 'Social Media'],
    assignedTeamId: 'team-2',
    onboardingDate: '2024-09-14',
    status: 'Inactive',
    notes: 'Seasonal retainer paused until Q1 2027.',
    activities: [
      { id: 'ca-8', type: 'Account Update', text: 'Retainer paused; account set to Inactive.', timestamp: 'Nov 10, 2026' },
    ],
  },
];

export const INITIAL_ONBOARDING_REQUESTS = [
  {
    id: 'ONB-301',
    companyName: 'Lumen Wellness Studio',
    contactPerson: 'Priyanka Shah',
    email: 'priyanka@lumenwellness.in',
    phone: '+91 98201 88412',
    industry: 'Healthcare & Wellness',
    requestedServices: ['SEO & Content', 'Social Media'],
    website: 'https://lumenwellness.in',
    submittedDate: '2026-12-17',
    approvalStatus: 'Pending',
    source: 'Google Forms · Sheet Row #142',
    notes: 'Looking to launch January wellness content calendar and organic search retainer.',
    rejectionReason: '',
  },
  {
    id: 'ONB-302',
    companyName: 'Kinetix Manufacturing',
    contactPerson: 'Rajesh Kulkarni',
    email: 'rkulkarni@kinetixmfg.com',
    phone: '+91 98230 91045',
    industry: 'Manufacturing',
    requestedServices: ['Brand Identity', 'Lead Generation'],
    website: 'https://kinetixmfg.com',
    submittedDate: '2026-12-18',
    approvalStatus: 'Pending',
    source: 'Google Forms · Sheet Row #143',
    notes: 'B2B industrial catalog refresh and distributor lead pipeline setup.',
    rejectionReason: '',
  },
  {
    id: 'ONB-303',
    companyName: 'Orbital Traders',
    contactPerson: 'Mohit Agarwal',
    email: 'mohit@orbitaltraders.in',
    phone: '+91 98104 33219',
    industry: 'Retail & E-Commerce',
    requestedServices: ['Paid Ads'],
    website: '',
    submittedDate: '2026-12-14',
    approvalStatus: 'Rejected',
    source: 'Google Forms · Sheet Row #139',
    notes: 'Requested immediate ad spend without verified business domain.',
    rejectionReason: 'Incomplete verification details and unverified business domain.',
  },
];

export function buildCompanyInitials(name) {
  return (name || '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

export function getClientProjects(client, tasks = []) {
  const baseProjects = CLIENT_PROJECTS_MOCK.filter((p) => p.clientId === client.id);
  const taskProjectNames = new Set(baseProjects.map((p) => p.name));

  // Include any additional project referenced in sharedTasks for this client
  const extraFromTasks = [];
  tasks.forEach((task) => {
    const belongs =
      task.clientId === client.id || task.clientName === client.companyName;
    if (belongs && task.projectName && !taskProjectNames.has(task.projectName)) {
      taskProjectNames.add(task.projectName);
      extraFromTasks.push({
        id: task.projectId || `prj-task-${task.id}`,
        clientId: client.id,
        name: task.projectName,
        teamId: client.assignedTeamId || '',
        teamName: task.department,
        status: task.status === 'Completed' ? 'Completed' : 'In Progress',
        progress: task.status === 'Completed' ? 100 : 50,
        deadline: task.dueDate,
      });
    }
  });

  return [...baseProjects, ...extraFromTasks];
}

export function getClientTasks(client, tasks = []) {
  return tasks.filter(
    (task) => task.clientId === client.id || task.clientName === client.companyName,
  );
}

export function validateClientEditForm(form, existingClients, editingClientId) {
  const errors = {};
  const trimmedCompany = (form.companyName || '').trim();
  const trimmedContact = (form.primaryContact || '').trim();
  const trimmedEmail = (form.email || '').trim().toLowerCase();
  const trimmedPhone = (form.phone || '').trim();

  if (!trimmedCompany) {
    errors.companyName = 'Company name is required.';
  } else if (
    existingClients.some(
      (c) =>
        c.companyName.toLowerCase() === trimmedCompany.toLowerCase() &&
        c.id !== editingClientId,
    )
  ) {
    errors.companyName = 'A client with this company name already exists.';
  }

  if (!trimmedContact) errors.primaryContact = 'Primary contact is required.';

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  } else if (
    existingClients.some(
      (c) => c.email.toLowerCase() === trimmedEmail && c.id !== editingClientId,
    )
  ) {
    errors.email = 'Another client already uses this email address.';
  }

  const digits = trimmedPhone.replace(/[\s\-()+]/g, '');
  if (!trimmedPhone) {
    errors.phone = 'Phone number is required.';
  } else if (!/^\d{10,15}$/.test(digits)) {
    errors.phone = 'Enter a valid 10–15 digit phone number.';
  }

  if (!form.industry) errors.industry = 'Industry is required.';

  return errors;
}

export const INITIAL_CLIENT_WORK_REQUESTS = [
  {
    id: 'WR-101',
    clientId: 'cli-1',
    clientName: 'Northstar Retail',
    projectId: 'prj-1',
    projectName: 'Q4 Brand Campaign Rollout',
    title: 'New Year Flash Sale Banner Kit',
    description:
      'Need 4 desktop + mobile flash sale promotional banners for Jan 1–3 campaign.',
    requestedDeadline: '2026-12-28',
    priority: 'High',
    attachments: [{ id: 'wr-att-1', name: 'new-year-sale-brief.pdf', size: '420 KB' }],
    submittedAt: 'Dec 18, 2026 · 10:15 AM',
    submittedDate: '2026-12-18',
    status: 'Pending Approval',
    reviewerNote: '',
    linkedTaskId: null,
  },
  {
    id: 'WR-102',
    clientId: 'cli-1',
    clientName: 'Northstar Retail',
    projectId: 'prj-5',
    projectName: 'Holiday Lookbook Launch',
    title: 'Social carousel aspect-ratio adaptations',
    description:
      'Adapt lookbook carousel creatives into 4:5 and 9:16 social variants for December drops.',
    requestedDeadline: '2026-12-20',
    priority: 'High',
    attachments: [],
    submittedAt: 'Dec 15, 2026 · 02:30 PM',
    submittedDate: '2026-12-15',
    status: 'Approved',
    reviewerNote: 'Approved by Admin and assigned to Brand Studio as TSK-1051.',
    linkedTaskId: 'TSK-1051',
  },
  {
    id: 'WR-103',
    clientId: 'cli-1',
    clientName: 'Northstar Retail',
    projectId: 'prj-1',
    projectName: 'Q4 Brand Campaign Rollout',
    title: 'Custom print brochure tri-fold layout',
    description: 'Requesting offline retail store brochure outside Q4 digital scope.',
    requestedDeadline: '2026-12-21',
    priority: 'Low',
    attachments: [],
    submittedAt: 'Dec 12, 2026 · 04:00 PM',
    submittedDate: '2026-12-12',
    status: 'Rejected',
    reviewerNote: 'Out of Q4 digital retainer scope; scheduled for Q1 retainer renewal.',
    linkedTaskId: null,
  },
];
