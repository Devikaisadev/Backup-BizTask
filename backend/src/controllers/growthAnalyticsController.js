import pg from 'pg';
import 'dotenv/config';

const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const BUSINESS_ROLES = new Set(['super_admin', 'admin', 'team_lead']);
const TASK_STATUS_LABELS = {
  pending: 'Pending', in_progress: 'In Progress', submitted: 'Submitted',
  internal_review: 'Internal Review', changes_requested: 'Changes Requested',
  client_review: 'Client Review', completed: 'Completed',
};

const mapInvoice = (row) => ({
  id: row.id,
  invoiceNumber: row.invoice_number,
  clientId: row.client_id,
  clientName: row.client_name,
  projectId: row.project_id,
  projectName: row.project_name,
  currency: row.currency,
  issueDate: String(row.issue_date).slice(0, 10),
  dueDate: String(row.due_date).slice(0, 10),
  totalAmount: Number(row.total_amount),
  amountPaid: Number(row.amount_paid),
  status: row.status,
  paymentHistory: row.payment_history || [],
});

export const getGrowthAnalytics = async (req, res) => {
  if (!BUSINESS_ROLES.has(req.user?.role)) return res.status(403).json({ success: false, message: 'Business growth analytics are not available to this role.' });
  const isTeamLead = req.user.role === 'team_lead';
  try {
    const optionalTables = await pool.query(`SELECT
      to_regclass('public.invoice_records') IS NOT NULL AS has_invoices,
      to_regclass('public.invoice_payments') IS NOT NULL AS has_payments,
      to_regclass('public.sales_leads') IS NOT NULL AS has_leads,
      to_regclass('public.client_management_records') IS NOT NULL AS has_client_records`);
    const availability = optionalTables.rows[0];
    const paymentJoin = availability.has_invoices && availability.has_payments
      ? `LEFT JOIN LATERAL (
          SELECT SUM(invoice.total_amount) billed_amount FROM invoice_records invoice
          WHERE invoice.deleted_at IS NULL AND (invoice.project_id=project.id::text OR (invoice.project_id IS NULL AND invoice.project_name=project."projectName"))
        ) revenue ON TRUE`
      : 'LEFT JOIN LATERAL (SELECT 0::numeric billed_amount) revenue ON TRUE';

    const [tasksResult, clientsResult, projectsResult, teamsResult] = await Promise.all([
      pool.query(`SELECT task."taskId" AS id, task.title, task.department,
        COALESCE(task."clientId"::text,task."clientCode") AS "clientId", task."clientName",
        COALESCE(task."projectId"::text,task."projectCode") AS "projectId", task."projectName",
        task."teamId"::text AS "teamId", task.status, task."createdAt" AS "createdAt",
        task."updatedAt" AS "updatedAt", task."dueDate" AS "dueDate"
        FROM tasks task WHERE ($1::boolean=FALSE OR task."teamLeadId"=$2::uuid)
        ORDER BY task."createdAt" DESC`, [isTeamLead,req.user.id]),
      pool.query(`SELECT client.id::text AS id, client.company_name AS "companyName", client.status,
        client.onboarding_date AS "onboardedDate", client.assigned_team_id AS "assignedTeamId",
        client.email, client.primary_contact AS "contactName"
        FROM clients client
        WHERE ($1::boolean=FALSE OR EXISTS (SELECT 1 FROM tasks task WHERE task."clientId"=client.id AND task."teamLeadId"=$2::uuid))
        ORDER BY client.company_name`, [isTeamLead,req.user.id]),
      pool.query(`SELECT project.id::text AS id, project."projectName" AS "projectName", project.status,
        project."startDate" AS "startDate", project."dueDate" AS "dueDate", project."clientId"::text AS "clientId",
        client.company_name AS "clientName", COUNT(task.id)::int AS "taskCount",
        COUNT(task.id) FILTER (WHERE task.status='completed')::int AS "completedTasks",
        COALESCE(ROUND(100.0 * COUNT(task.id) FILTER (WHERE task.status='completed') / NULLIF(COUNT(task.id),0),1),0)::float AS progress,
        COALESCE(revenue.billed_amount,0)::float AS "billedRevenue"
        FROM projects project
        LEFT JOIN clients client ON client.id=project."clientId"
        LEFT JOIN tasks task ON task."projectId"=project.id AND ($1::boolean=FALSE OR task."teamLeadId"=$2::uuid)
        ${paymentJoin}
        WHERE ($1::boolean=FALSE OR EXISTS (SELECT 1 FROM tasks lead_task WHERE lead_task."projectId"=project.id AND lead_task."teamLeadId"=$2::uuid))
        GROUP BY project.id,client.company_name,revenue.billed_amount ORDER BY project."projectName"`, [isTeamLead,req.user.id]),
      pool.query(`SELECT team.id::text AS id, team."teamName" AS name, team.department,
        COUNT(task.id)::int AS "taskCount", COUNT(task.id) FILTER (WHERE task.status='completed')::int AS "completedTasks",
        COUNT(task.id) FILTER (WHERE task.status <> 'completed' AND task."dueDate"::date < CURRENT_DATE)::int AS "overdueTasks",
        COALESCE(ROUND(100.0 * COUNT(task.id) FILTER (WHERE task.status='completed') / NULLIF(COUNT(task.id),0),1),0)::float AS "completionRate"
        FROM teams team LEFT JOIN tasks task ON task."teamId"=team.id
        WHERE ($1::boolean=FALSE OR team."teamLeadId"=$2::uuid)
        GROUP BY team.id ORDER BY team."teamName"`, [isTeamLead,req.user.id]),
    ]);

    let invoices = [];
    let revenue = { billed: 0, collected: 0, outstanding: 0, overdue: 0 };
    if (availability.has_invoices) {
      const invoiceResult = await pool.query(`SELECT invoice.id,invoice.invoice_number,invoice.client_id,invoice.client_name,
        invoice.project_id,invoice.project_name,invoice.currency,invoice.issue_date,invoice.due_date,invoice.total_amount,invoice.status,
        COALESCE(payment_summary.amount_paid,0) amount_paid,COALESCE(payment_summary.payment_history,'[]'::jsonb) payment_history
        FROM invoice_records invoice
        ${availability.has_payments ? `LEFT JOIN LATERAL (SELECT SUM(payment.amount) amount_paid,
          jsonb_agg(jsonb_build_object('id',payment.id,'amount',payment.amount,'date',payment.payment_date,'method',payment.method,'reference',payment.reference,'notes',payment.notes,'isMock',false) ORDER BY payment.payment_date,payment.created_at) payment_history
          FROM invoice_payments payment WHERE payment.invoice_id=invoice.id AND payment.deleted_at IS NULL) payment_summary ON TRUE` : 'LEFT JOIN LATERAL (SELECT 0::numeric amount_paid, NULL::jsonb payment_history) payment_summary ON TRUE'}
        WHERE invoice.deleted_at IS NULL
          AND ($1::boolean=FALSE OR EXISTS (SELECT 1 FROM tasks scoped WHERE scoped."teamLeadId"=$2::uuid AND (scoped."projectId"::text=invoice.project_id OR scoped."projectName"=invoice.project_name OR scoped."clientId"::text=invoice.client_id)))
        ORDER BY invoice.issue_date`, [isTeamLead,req.user.id]);
      invoices = invoiceResult.rows.map(mapInvoice);
      for (const invoice of invoices) {
        if (!['Draft','Cancelled'].includes(invoice.status)) revenue.billed += invoice.totalAmount;
        revenue.collected += invoice.amountPaid;
        const balance = Math.max(0,invoice.totalAmount-invoice.amountPaid);
        revenue.outstanding += balance;
        if (balance > 0 && invoice.dueDate < new Date().toISOString().slice(0,10)) revenue.overdue += balance;
      }
    }

    let leads = [];
    if (availability.has_leads) {
      const leadResult = await pool.query(`SELECT lead.id,lead.stage,lead.payload,lead.created_at AS "createdAt"
        FROM sales_leads lead WHERE ($1::boolean=FALSE OR lead.assigned_rep_code IN (SELECT employee.employee_code FROM employees employee WHERE employee.user_id=$2::uuid))`, [isTeamLead,req.user.id]);
      leads = leadResult.rows.map((row) => ({ ...row.payload, id: row.id, stage: row.stage, createdAt: row.createdAt }));
    }

    const clients = clientsResult.rows;
    if (availability.has_client_records) {
      const records = await pool.query(`SELECT id,payload FROM client_management_records WHERE record_type='client' AND deleted=FALSE
        AND ($1::boolean=FALSE OR id IN (SELECT DISTINCT COALESCE(task."clientCode",task."clientId"::text) FROM tasks task WHERE task."teamLeadId"=$2::uuid))`, [isTeamLead,req.user.id]);
      const knownIds = new Set(clients.map((client) => client.id));
      records.rows.forEach(({ id, payload }) => {
        if (knownIds.has(id)) return;
        clients.push({ id, companyName: payload.companyName || '', status: payload.status || 'Active', onboardedDate: payload.onboardedDate || payload.createdAt || null, assignedTeamId: payload.assignedTeamId || '' });
      });
    }

    const tasks = tasksResult.rows.map((task) => ({ ...task, status: TASK_STATUS_LABELS[task.status] || task.status }));
    const projects = projectsResult.rows.map((project) => ({
      ...project,
      status: project.taskCount > 0 && project.completedTasks === project.taskCount ? 'Completed' : project.status,
    }));
    const completionRate = tasks.length
      ? Number((100 * tasks.filter((task) => task.status === 'Completed').length / tasks.length).toFixed(1)) : 0;
    return res.json({ success: true, source: 'neon', analytics: {
      clients, tasks, leads, invoices,
      projects,
      teams: teamsResult.rows,
      revenue: Object.fromEntries(Object.entries(revenue).map(([key,value]) => [key,Number(value.toFixed(2))])),
      summary: { activeClients: clients.filter((client) => client.status === 'Active').length, totalClients: clients.length, taskCompletionRate: completionRate, totalTasks: tasks.length, completedTasks: tasks.filter((task) => task.status === 'Completed').length, totalProjects: projects.length, totalTeams: teamsResult.rows.length },
    } });
  } catch (error) {
    console.error('Growth analytics query error:', error);
    return res.status(500).json({ success: false, message: 'Failed to load growth analytics from Neon.' });
  }
};
