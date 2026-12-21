import { isTaskOverdue } from './taskManagementData';

/**
 * Computes consistent employee task performance metrics and chart series
 * directly from shared task records for Week, Month, and Year views.
 */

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

export const PERFORMANCE_PERIODS = [
  {
    id: 'week',
    label: 'Week',
    graphTitle: 'Daily Task Performance',
    dateRangeLabel: 'Dec 14 – Dec 20, 2026',
  },
  {
    id: 'month',
    label: 'Month',
    graphTitle: 'Weekly Task Performance',
    dateRangeLabel: 'Dec 1 – Dec 31, 2026',
  },
  {
    id: 'year',
    label: 'Year',
    graphTitle: 'Monthly Task Performance',
    dateRangeLabel: 'Jan 1 – Dec 31, 2026',
  },
];

export function getTasksForEmployee(employee, tasks) {
  if (!employee || !Array.isArray(tasks)) return [];
  if (employee.role === 'Super Admin' || employee.role === 'Admin') {
    return tasks.filter(
      (task) =>
        task.assignedEmployee === employee.fullName ||
        task.teamLeadName === employee.fullName ||
        task.department === employee.department,
    );
  }
  if (employee.role === 'Team Lead') {
    return tasks.filter(
      (task) =>
        task.teamLeadName === employee.fullName ||
        task.assignedEmployee === employee.fullName,
    );
  }
  return tasks.filter((task) => task.assignedEmployee === employee.fullName);
}

export function computeEmployeePerformance(employee, tasks, period = null) {
  const employeeTasks = getTasksForEmployee(employee, tasks);

  let filteredTasks = employeeTasks;
  let dateRangeLabel = 'All Recorded Tasks';
  let graphTitle = '';
  let series = [];

  if (period === 'week') {
    filteredTasks = employeeTasks.filter((t) => {
      const d = t.dueDate || t.startDate || '';
      return d >= WEEK_START && d <= WEEK_END;
    });
    dateRangeLabel = 'Dec 14 – Dec 20, 2026';
    graphTitle = 'Daily Task Performance';
    series = WEEK_DAYS.map((wd) => {
      const dayTasks = filteredTasks.filter((t) => (t.dueDate || t.startDate) === wd.date);
      return {
        label: wd.label,
        assigned: dayTasks.length,
        completed: dayTasks.filter((t) => t.status === 'Completed').length,
      };
    });
  } else if (period === 'month') {
    filteredTasks = employeeTasks.filter((t) => {
      const d = t.dueDate || t.startDate || '';
      return d >= MONTH_START && d <= MONTH_END;
    });
    dateRangeLabel = 'Dec 1 – Dec 31, 2026';
    graphTitle = 'Weekly Task Performance';
    series = MONTH_WEEKS.map((wk) => {
      const wkTasks = filteredTasks.filter((t) => {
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
    filteredTasks = employeeTasks.filter((t) => {
      const d = t.dueDate || t.startDate || '';
      return d >= YEAR_START && d <= YEAR_END;
    });
    dateRangeLabel = 'Jan 1 – Dec 31, 2026';
    graphTitle = 'Monthly Task Performance';
    series = YEAR_MONTHS.map((label, monthIdx) => {
      const monthPrefix = `2026-${String(monthIdx + 1).padStart(2, '0')}`;
      const mTasks = filteredTasks.filter((t) =>
        (t.dueDate || t.startDate || '').startsWith(monthPrefix),
      );
      return {
        label,
        assigned: mTasks.length,
        completed: mTasks.filter((t) => t.status === 'Completed').length,
      };
    });
  }

  const totalAssigned = filteredTasks.length;
  const completed = filteredTasks.filter((t) => t.status === 'Completed').length;
  const pending = filteredTasks.filter((t) => t.status !== 'Completed').length;
  const overdue = filteredTasks.filter((t) => isTaskOverdue(t)).length;
  const completionRate =
    totalAssigned > 0 ? Math.round((completed / totalAssigned) * 100) : 0;

  return {
    metrics: {
      totalAssigned,
      completed,
      pending,
      overdue,
      completionRate,
    },
    dateRangeLabel,
    graphTitle,
    series,
  };
}
