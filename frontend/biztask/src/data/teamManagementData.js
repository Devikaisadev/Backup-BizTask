import { EMPLOYEE_DEPARTMENTS } from './employeeManagementData';
import { isTaskOverdue } from './taskManagementData';

/**
 * Centralized Team Management mock data & shared derivation helpers.
 * Consumes shared `employees` and `tasks` records so all three modules stay synchronized.
 *
 * Prepared for future REST API integration and backend-enforced RBAC.
 */

export const TEAM_STATUSES = ['Active', 'Inactive'];

export const INITIAL_TEAMS = [
  {
    id: 'team-1',
    name: 'Brand Studio',
    description: 'Leads visual identity, campaign creative direction, and brand asset production.',
    department: 'Creative & Content',
    teamLeadId: 'EMP-1011',
    status: 'Active',
    accentTone: 'yellow',
    createdAt: '2024-06-12',
  },
  {
    id: 'team-2',
    name: 'Content & Copy',
    description: 'Manages editorial calendars, campaign messaging, and brand storytelling.',
    department: 'Creative & Content',
    teamLeadId: 'EMP-1011',
    status: 'Inactive',
    accentTone: 'lavender',
    createdAt: '2024-08-04',
  },
  {
    id: 'team-3',
    name: 'Core Platform',
    description: 'Oversees internal tooling reliability, security policies, and system operations.',
    department: 'Platform Ops',
    teamLeadId: 'EMP-1012',
    status: 'Active',
    accentTone: 'blue',
    createdAt: '2024-02-01',
  },
  {
    id: 'team-4',
    name: 'Client Onboarding',
    description: 'Handles Google Form intake validation, workspace setup, and client handoffs.',
    department: 'Platform Ops',
    teamLeadId: 'EMP-1012',
    status: 'Active',
    accentTone: 'beige',
    createdAt: '2024-07-10',
  },
  {
    id: 'team-5',
    name: 'SEO & Growth',
    description: 'Executes search optimization, landing conversion improvements, and client growth analytics.',
    department: 'Growth Marketing',
    teamLeadId: 'EMP-1013',
    status: 'Active',
    accentTone: 'blue',
    createdAt: '2024-08-22',
  },
  {
    id: 'team-6',
    name: 'Accounts & Billing',
    description: 'Tracks client invoicing, overdue follow-ups, and vendor payout reconciliations.',
    department: 'Finance & Admin',
    teamLeadId: 'EMP-1014',
    status: 'Active',
    accentTone: 'beige',
    createdAt: '2024-09-05',
  },
  {
    id: 'team-7',
    name: 'Enterprise Sales',
    description: 'Drives pipeline progression from discovery through client conversion.',
    department: 'Sales & BD',
    teamLeadId: 'EMP-1015',
    status: 'Active',
    accentTone: 'lavender',
    createdAt: '2024-10-18',
  },
  {
    id: 'team-8',
    name: 'HR & Operations',
    description: 'Monitors attendance compliance, leave workflows, and weekly workforce reporting.',
    department: 'People Ops',
    teamLeadId: 'EMP-1016',
    status: 'Active',
    accentTone: 'yellow',
    createdAt: '2024-11-10',
  },
];

export function getTeamMembers(team, employees) {
  if (!team || !Array.isArray(employees)) return [];
  return employees.filter((emp) => emp.teamId === team.id);
}

export function getTeamLead(team, employees) {
  if (!team || !Array.isArray(employees)) return null;
  return employees.find((emp) => emp.id === team.teamLeadId) || null;
}

/**
 * Associates shared tasks with a team using explicit `teamId` or Team Lead / member linkage.
 */
export function getTasksForTeam(team, tasks, employees) {
  if (!team || !Array.isArray(tasks)) return [];
  const lead = getTeamLead(team, employees);
  const members = getTeamMembers(team, employees);
  const memberNames = new Set(members.map((m) => m.fullName));

  return tasks.filter((task) => {
    if (task.teamId) return task.teamId === team.id;
    const matchesMember = Boolean(task.assignedEmployee && memberNames.has(task.assignedEmployee));
    const matchesLeadAndDept =
      Boolean(lead && task.teamLeadName === lead.fullName) &&
      task.department === team.department;
    return matchesMember || (matchesLeadAndDept && members.length > 0);
  });
}

export function computeTeamTaskStats(teamTasks) {
  const total = teamTasks.length;
  const completed = teamTasks.filter((t) => t.status === 'Completed').length;
  const pending = teamTasks.filter((t) => t.status !== 'Completed').length;
  const overdue = teamTasks.filter((t) => isTaskOverdue(t)).length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { total, completed, pending, overdue, completionRate };
}

const WEEK_START = '2026-12-14';
const WEEK_END = '2026-12-20';
const WEEK_DAYS = [
  { date: '2026-12-14', label: 'Mon' },
  { date: '2026-12-15', label: 'Tue' },
  { date: '2026-12-16', label: 'Wed' },
  { date: '2026-12-17', label: 'Thu' },
  { date: '2026-12-18', label: 'Fri' },
  { date: '2026-12-19', label: 'Sat' },
  { date: '2026-12-20', label: 'Sun' },
];

const MONTH_START = '2026-12-01';
const MONTH_END = '2026-12-31';
const MONTH_WEEKS = [
  { label: 'Wk 1', start: '2026-12-01', end: '2026-12-06' },
  { label: 'Wk 2', start: '2026-12-07', end: '2026-12-13' },
  { label: 'Wk 3', start: '2026-12-14', end: '2026-12-20' },
  { label: 'Wk 4', start: '2026-12-21', end: '2026-12-27' },
  { label: 'Wk 5', start: '2026-12-28', end: '2026-12-31' },
];

const YEAR_START = '2026-01-01';
const YEAR_END = '2026-12-31';
const YEAR_MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export function computeTeamPerformance(teamTasks, period = null) {
  let filtered = teamTasks;
  let dateRangeLabel = 'All Recorded Team Tasks';
  let graphTitle = '';
  let series = [];

  if (period === 'week') {
    filtered = teamTasks.filter((t) => {
      const d = t.dueDate || t.startDate || '';
      return d >= WEEK_START && d <= WEEK_END;
    });
    dateRangeLabel = 'Dec 14 – Dec 20, 2026';
    graphTitle = 'Daily Team Task Performance';
    series = WEEK_DAYS.map((wd) => {
      const dayTasks = filtered.filter((t) => (t.dueDate || t.startDate) === wd.date);
      return {
        label: wd.label,
        assigned: dayTasks.length,
        completed: dayTasks.filter((t) => t.status === 'Completed').length,
      };
    });
  } else if (period === 'month') {
    filtered = teamTasks.filter((t) => {
      const d = t.dueDate || t.startDate || '';
      return d >= MONTH_START && d <= MONTH_END;
    });
    dateRangeLabel = 'Dec 1 – Dec 31, 2026';
    graphTitle = 'Weekly Team Task Performance';
    series = MONTH_WEEKS.map((wk) => {
      const wkTasks = filtered.filter((t) => {
        const d = t.dueDate || t.startDate || '';
        return d >= wk.start && d <= wk.end;
      });
      return {
        label: wk.label,
        assigned: wkTasks.length,
        completed: wkTasks.filter((t) => t.status === 'Completed').length,
      };
    });
  } else if (period === 'year') {
    filtered = teamTasks.filter((t) => {
      const d = t.dueDate || t.startDate || '';
      return d >= YEAR_START && d <= YEAR_END;
    });
    dateRangeLabel = 'Jan 1 – Dec 31, 2026';
    graphTitle = 'Monthly Team Task Performance';
    series = YEAR_MONTHS.map((label, monthIdx) => {
      const prefix = `2026-${String(monthIdx + 1).padStart(2, '0')}`;
      const mTasks = filtered.filter((t) => (t.dueDate || t.startDate || '').startsWith(prefix));
      return {
        label,
        assigned: mTasks.length,
        completed: mTasks.filter((t) => t.status === 'Completed').length,
      };
    });
  }

  return {
    metrics: computeTeamTaskStats(filtered),
    dateRangeLabel,
    graphTitle,
    series,
  };
}

/**
 * Derives an employee's "today" attendance status label (for Dec 18, 2026) consistently
 * from `getEmployeeMonthAttendance`.
 */
export function getTodayAttendanceStatusLabel(dayStatus) {
  switch (dayStatus) {
    case 'present':
      return 'Present';
    case 'wfh':
      return 'WFH';
    case 'halfDay':
      return 'Half-Day';
    case 'leave':
      return 'Leave';
    case 'absent':
      return 'Absent';
    default:
      return 'Present';
  }
}

export function validateTeamForm(form, existingTeams, editingTeamId = null) {
  const errors = {};
  const trimmedName = (form.name || '').trim();
  const trimmedDesc = (form.description || '').trim();

  if (!trimmedName) {
    errors.name = 'Team name is required.';
  } else if (
    existingTeams.some(
      (t) => t.name.toLowerCase() === trimmedName.toLowerCase() && t.id !== editingTeamId,
    )
  ) {
    errors.name = 'A team with this name already exists.';
  }

  if (!trimmedDesc) {
    errors.description = 'Team description is required.';
  }

  if (!EMPLOYEE_DEPARTMENTS.includes(form.department)) {
    errors.department = 'Please select a valid department.';
  }

  if (!form.teamLeadId) {
    errors.teamLeadId = 'Please assign a Team Lead.';
  }

  if (!TEAM_STATUSES.includes(form.status)) {
    errors.status = 'Please select team status.';
  }

  return errors;
}

/**
 * Resolves the authorized teams, employees, project IDs, and client IDs for a Team Lead
 * from centralized shared records (frontend UX scoping; backend enforces real RBAC).
 */
export function resolveTeamLeadScope({
  user,
  teams = [],
  employees = [],
  tasks = [],
  clients = [],
  projects = [],
}) {
  const leadEmployeeId = user?.linkedEmployeeId || 'EMP-1011';
  const userTeamId = user?.teamId;
  const leadName = user?.name || 'Riya Kulkarni';

  const ownedTeams = teams.filter((t) => t.teamLeadId === leadEmployeeId);
  const ledTeams =
    ownedTeams.length > 0
      ? ownedTeams
      : userTeamId
        ? teams.filter((t) => t.id === userTeamId)
        : [];

  const primaryTeam = ledTeams.find((t) => t.status === 'Active') || ledTeams[0] || null;
  const authorizedTeamIds = new Set(ledTeams.map((t) => t.id));

  const teamEmployees = employees.filter(
    (emp) =>
      authorizedTeamIds.has(emp.teamId) ||
      emp.reportingManagerId === leadEmployeeId ||
      emp.id === leadEmployeeId,
  );
  const teamEmployeeIds = new Set(teamEmployees.map((e) => e.id));
  const teamEmployeeNames = new Set(teamEmployees.map((e) => e.fullName));

  const scopedTasks = tasks.filter(
    (t) =>
      t.teamLeadName === leadName ||
      (t.teamId && authorizedTeamIds.has(t.teamId)) ||
      (t.assignedEmployee && teamEmployeeNames.has(t.assignedEmployee)),
  );

  const authorizedProjects = projects.filter(
    (p) =>
      authorizedTeamIds.has(p.teamId) ||
      scopedTasks.some((t) => t.projectId === p.id),
  );

  const authorizedClientIds = new Set([
    ...authorizedProjects.map((p) => p.clientId).filter(Boolean),
    ...scopedTasks.map((t) => t.clientId).filter(Boolean),
  ]);

  const authorizedClients = clients.filter((c) => authorizedClientIds.has(c.id));

  return {
    leadEmployeeId,
    leadName,
    ledTeams,
    primaryTeam,
    authorizedTeamIds,
    teamEmployees,
    teamEmployeeIds,
    teamEmployeeNames,
    scopedTasks,
    authorizedProjects,
    authorizedClientIds,
    authorizedClients,
  };
}
