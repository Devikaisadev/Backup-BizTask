import crypto from 'crypto';
import pg from 'pg';
import 'dotenv/config';

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const INITIAL_SEED_EMPLOYEES = [
  {
    employeeCode: 'EMP-1001',
    fullName: 'Vikramaditya Rao',
    initials: 'VR',
    email: 'vikram@biztask.io',
    contactNumber: '+91 98201 11001',
    designation: 'Chief Executive Officer',
    department: 'Executive Leadership',
    teamId: 'TM-001',
    teamName: 'Executive Leadership',
    role: 'Super Admin',
    reportingManagerId: null,
    reportingManagerName: 'Board of Directors',
    joiningDate: '2023-01-10',
    status: 'Active',
    responsibilities: [
      'Organization-wide governance and strategy',
      'Portal security and role approvals',
    ],
    taskMetrics: {
      assignedTasksCount: 6,
      completedTasksCount: 5,
      inProgressCount: 1,
      overdueTasksCount: 0,
      avgCompletionHours: 4.5,
    },
    monthlyAttendance: {
      presentDays: 21,
      lateDays: 0,
      wfhDays: 1,
      leaveDays: 0,
      workingDays: 22,
    },
    recentActivity: [
      { id: 'ACT-1001', text: 'Approved Q4 operational budget', date: '2026-12-18' },
    ],
  },
  {
    employeeCode: 'EMP-1002',
    fullName: 'Ananya Deshmukh',
    initials: 'AD',
    email: 'ananya.d@biztask.io',
    contactNumber: '+91 98201 11002',
    designation: 'Operations Admin',
    department: 'Operations',
    teamId: 'TM-001',
    teamName: 'Executive Leadership',
    role: 'Admin',
    reportingManagerId: 'EMP-1001',
    reportingManagerName: 'Vikramaditya Rao',
    joiningDate: '2023-04-14',
    status: 'Active',
    responsibilities: [
      'Workforce onboarding and policy compliance',
      'Cross-department SLA monitoring',
    ],
    taskMetrics: {
      assignedTasksCount: 12,
      completedTasksCount: 10,
      inProgressCount: 2,
      overdueTasksCount: 0,
      avgCompletionHours: 6.2,
    },
    monthlyAttendance: {
      presentDays: 20,
      lateDays: 1,
      wfhDays: 1,
      leaveDays: 0,
      workingDays: 22,
    },
    recentActivity: [
      { id: 'ACT-1002', text: 'Reviewed December attendance logs', date: '2026-12-18' },
    ],
  },
  {
    employeeCode: 'EMP-1003',
    fullName: 'Rohan Malhotra',
    initials: 'RM',
    email: 'rohan.m@biztask.io',
    contactNumber: '+91 98201 11003',
    designation: 'Engineering Team Lead',
    department: 'Engineering',
    teamId: 'TM-002',
    teamName: 'Platform Engineering',
    role: 'Team Lead',
    reportingManagerId: 'EMP-1001',
    reportingManagerName: 'Leadership',
    joiningDate: '2023-07-01',
    status: 'Active',
    responsibilities: [
      'Lead Platform Engineering sprints and code reviews',
      'Coordinate API and UI release milestones',
    ],
    taskMetrics: {
      assignedTasksCount: 18,
      completedTasksCount: 15,
      inProgressCount: 3,
      overdueTasksCount: 0,
      avgCompletionHours: 5.4,
    },
    monthlyAttendance: {
      presentDays: 19,
      lateDays: 1,
      wfhDays: 2,
      leaveDays: 0,
      workingDays: 22,
    },
    recentActivity: [
      { id: 'ACT-1003', text: 'Merged authentication hardening PR', date: '2026-12-19' },
    ],
  },
  {
    employeeCode: 'EMP-1004',
    fullName: 'Meera Nair',
    initials: 'MN',
    email: 'meera.n@biztask.io',
    contactNumber: '+91 98201 11004',
    designation: 'Senior Frontend Engineer',
    department: 'Engineering',
    teamId: 'TM-002',
    teamName: 'Platform Engineering',
    role: 'Employee',
    reportingManagerId: 'EMP-1003',
    reportingManagerName: 'Rohan Malhotra',
    joiningDate: '2024-02-12',
    status: 'Active',
    responsibilities: [
      'Build Super Admin portal modules and reusable UI',
      'Ensure responsive layout and accessibility compliance',
    ],
    taskMetrics: {
      assignedTasksCount: 14,
      completedTasksCount: 11,
      inProgressCount: 2,
      overdueTasksCount: 1,
      avgCompletionHours: 7.0,
    },
    monthlyAttendance: {
      presentDays: 18,
      lateDays: 0,
      wfhDays: 3,
      leaveDays: 1,
      workingDays: 22,
    },
    recentActivity: [
      { id: 'ACT-1004', text: 'Shipped Employee Profile Drawer UI', date: '2026-12-19' },
    ],
  },
  {
    employeeCode: 'EMP-1005',
    fullName: 'Kabir Sharma',
    initials: 'KS',
    email: 'kabir.s@biztask.io',
    contactNumber: '+91 98201 11005',
    designation: 'Growth & Client Lead',
    department: 'Client Success',
    teamId: 'TM-003',
    teamName: 'Client Success & Growth',
    role: 'Team Lead',
    reportingManagerId: 'EMP-1002',
    reportingManagerName: 'Leadership',
    joiningDate: '2024-05-20',
    status: 'Active',
    responsibilities: [
      'Manage enterprise client onboarding',
      'Track client retainer renewals and NPS',
    ],
    taskMetrics: {
      assignedTasksCount: 15,
      completedTasksCount: 13,
      inProgressCount: 2,
      overdueTasksCount: 0,
      avgCompletionHours: 4.8,
    },
    monthlyAttendance: {
      presentDays: 20,
      lateDays: 0,
      wfhDays: 2,
      leaveDays: 0,
      workingDays: 22,
    },
    recentActivity: [
      { id: 'ACT-1005', text: 'Completed Q4 client QBR deck', date: '2026-12-17' },
    ],
  },
];

async function initEmployeesTable() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS employees (
        id UUID PRIMARY KEY,
        employee_code TEXT NOT NULL UNIQUE,
        user_id UUID UNIQUE REFERENCES users(id) ON DELETE SET NULL,
        full_name TEXT NOT NULL,
        initials TEXT NOT NULL,
        avatar_url TEXT,
        email TEXT NOT NULL UNIQUE,
        contact_number TEXT,
        designation TEXT NOT NULL,
        department TEXT NOT NULL,
        team_id TEXT,
        team_name TEXT,
        role TEXT NOT NULL,
        reporting_manager_id TEXT,
        reporting_manager_name TEXT,
        joining_date TEXT,
        status TEXT NOT NULL DEFAULT 'Active',
        responsibilities JSONB,
        task_metrics JSONB,
        monthly_attendance JSONB,
        recent_activity JSONB,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    const countResult = await client.query(`SELECT COUNT(*)::int AS count FROM employees`);
    const existingCount = countResult.rows[0].count;

    if (existingCount === 0) {
      for (const emp of INITIAL_SEED_EMPLOYEES) {
        const userMatch = await client.query(
          `SELECT id FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1`,
          [emp.email],
        );
        const linkedUserId = userMatch.rows[0]?.id || null;

        await client.query(
          `INSERT INTO employees (
            id, employee_code, user_id, full_name, initials, avatar_url, email,
            contact_number, designation, department, team_id, team_name, role,
            reporting_manager_id, reporting_manager_name, joining_date, status,
            responsibilities, task_metrics, monthly_attendance, recent_activity,
            created_at, updated_at
          ) VALUES (
            $1, $2, $3, $4, $5, NULL, $6, $7, $8, $9, $10, $11, $12,
            $13, $14, $15, $16, $17::jsonb, $18::jsonb, $19::jsonb, $20::jsonb,
            NOW(), NOW()
          )`,
          [
            crypto.randomUUID(),
            emp.employeeCode,
            linkedUserId,
            emp.fullName,
            emp.initials,
            emp.email.toLowerCase(),
            emp.contactNumber,
            emp.designation,
            emp.department,
            emp.teamId,
            emp.teamName,
            emp.role,
            emp.reportingManagerId,
            emp.reportingManagerName,
            emp.joiningDate,
            emp.status,
            JSON.stringify(emp.responsibilities),
            JSON.stringify(emp.taskMetrics),
            JSON.stringify(emp.monthlyAttendance),
            JSON.stringify(emp.recentActivity),
          ],
        );
      }
      console.log(`Seeded ${INITIAL_SEED_EMPLOYEES.length} initial employees.`);
    } else {
      console.log(`Employees table already has ${existingCount} rows.`);
    }
  } finally {
    client.release();
    await pool.end();
  }
}

initEmployeesTable()
  .then(() => {
    console.log('Employees table initialization complete.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Failed to initialize employees table:', err);
    process.exit(1);
  });
