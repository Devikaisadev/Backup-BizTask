import crypto from 'crypto';
import 'dotenv/config';
import { recordActivity } from '../services/activityLogService.js';
import { notifyTaskRecipients } from '../services/notificationService.js';
import { awardPerformancePoints, SCORE_WEIGHTS } from '../services/performanceService.js';
import pool from '../config/postgres.js';

let extraColumnsReady;
const ensureTaskExtraColumns = () =>
  (extraColumnsReady ||= pool.query(`
    ALTER TABLE tasks
      ADD COLUMN IF NOT EXISTS "isPersonal" BOOLEAN NOT NULL DEFAULT FALSE,
      ADD COLUMN IF NOT EXISTS "category" TEXT,
      ADD COLUMN IF NOT EXISTS "ownerUserId" UUID REFERENCES users(id) ON DELETE SET NULL,
      ADD COLUMN IF NOT EXISTS "progress" INTEGER NOT NULL DEFAULT 0;
  `));

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const PRIORITY_TO_DB = {
  High: 'high',
  Medium: 'medium',
  Low: 'low',
  high: 'high',
  medium: 'medium',
  low: 'low',
};

const PRIORITY_TO_UI = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

const STATUS_TO_DB = {
  Pending: 'pending',
  'In Progress': 'in_progress',
  Submitted: 'submitted',
  'Internal Review': 'internal_review',
  'Changes Requested': 'changes_requested',
  'Client Review': 'client_review',
  Completed: 'completed',
  pending: 'pending',
  in_progress: 'in_progress',
  submitted: 'submitted',
  internal_review: 'internal_review',
  changes_requested: 'changes_requested',
  client_review: 'client_review',
  completed: 'completed',
};

const STATUS_TO_UI = {
  pending: 'Pending',
  in_progress: 'In Progress',
  submitted: 'Submitted',
  internal_review: 'Internal Review',
  changes_requested: 'Changes Requested',
  client_review: 'Client Review',
  completed: 'Completed',
};

const toIsoDateOnly = (value) => {
  if (!value) return '';
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  const str = String(value);
  return str.length >= 10 ? str.slice(0, 10) : str;
};

const mapTaskRow = (row) => ({
  id: row.taskId,
  dbId: row.id,
  title: row.title,
  description: row.description || '',
  department: row.department,
  clientId: row.clientId || row.clientCode || null,
  clientName: row.clientName || (row.clientId || row.clientCode ? 'Client' : null),
  projectId: row.projectId || row.projectCode || '',
  projectName: row.projectName || '',
  teamId: row.teamId || null,
  teamLeadId: row.teamLeadCode || row.teamLeadId,
  teamLeadName: row.teamLeadName || 'Team Lead',
  assignedEmployee: row.assignedEmployee || null,
  priority: PRIORITY_TO_UI[row.priority] || 'Medium',
  status: STATUS_TO_UI[row.status] || 'Pending',
  startDate: toIsoDateOnly(row.startDate),
  dueDate: toIsoDateOnly(row.dueDate),
  clientApprovalRequired: Boolean(row.clientApprovalRequired),
  clientChangesRequested: Boolean(row.clientChangesRequested),
  attachments: Array.isArray(row.attachments) ? row.attachments : [],
  deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
  reviewHistory: Array.isArray(row.reviewHistory) ? row.reviewHistory : [],
  timeline: Array.isArray(row.timeline) ? row.timeline : [],
  isPersonal: Boolean(row.isPersonal),
  category: row.category || '',
  ownerUserId: row.ownerUserId || null,
  progress: Number.isFinite(Number(row.progress)) ? Number(row.progress) : 0,
  createdAt: row.createdAt ? new Date(row.createdAt).toISOString() : new Date().toISOString(),
  updatedAt: row.updatedAt ? new Date(row.updatedAt).toISOString() : new Date().toISOString(),
});

const generateNextTaskCode = async () => {
  const result = await pool.query(
    `SELECT "taskId" FROM tasks WHERE "taskId" ~ '^TSK-[0-9]+$'`,
  );
  let maxNumber = 1050;
  for (const row of result.rows) {
    const num = Number.parseInt(row.taskId.replace('TSK-', ''), 10);
    if (!Number.isNaN(num) && num > maxNumber) {
      maxNumber = num;
    }
  }
  return `TSK-${maxNumber + 1}`;
};

const resolveOptionalUuid = async (tableName, rawValue) => {
  if (!rawValue || !UUID_RE.test(String(rawValue))) return null;
  const res = await pool.query(
    `SELECT id FROM ${tableName} WHERE id = $1 LIMIT 1`,
    [String(rawValue)],
  );
  return res.rows[0]?.id || null;
};

const resolveTeamLeadUserId = async (rawTeamLeadId, teamLeadName, fallbackUserId) => {
  if (rawTeamLeadId && UUID_RE.test(String(rawTeamLeadId))) {
    const byId = await pool.query(`SELECT id FROM users WHERE id = $1 LIMIT 1`, [
      String(rawTeamLeadId),
    ]);
    if (byId.rows[0]?.id) return byId.rows[0].id;
  }

  if (rawTeamLeadId) {
    const byEmp = await pool.query(
      `SELECT user_id FROM employees WHERE employee_code = $1 AND user_id IS NOT NULL LIMIT 1`,
      [String(rawTeamLeadId)],
    );
    if (byEmp.rows[0]?.user_id) return byEmp.rows[0].user_id;
  }

  if (teamLeadName) {
    const byName = await pool.query(
      `SELECT id FROM users WHERE LOWER("fullName") = LOWER($1) LIMIT 1`,
      [String(teamLeadName).trim()],
    );
    if (byName.rows[0]?.id) return byName.rows[0].id;
  }

  if (fallbackUserId && UUID_RE.test(String(fallbackUserId))) {
    const byFallback = await pool.query(`SELECT id FROM users WHERE id = $1 LIMIT 1`, [
      String(fallbackUserId),
    ]);
    if (byFallback.rows[0]?.id) return byFallback.rows[0].id;
  }

  const anyUser = await pool.query(`SELECT id FROM users ORDER BY "createdAt" ASC LIMIT 1`);
  return anyUser.rows[0]?.id || null;
};

const getTaskScope = (user) => {
  if (['super_admin', 'admin'].includes(user?.role)) {
    return {
      clause: 'TRUE',
      params: [],
    };
  }
  if (user?.role === 'team_lead') {
    return {
      clause: `(
        task."teamLeadId" = $1
        OR task."ownerUserId" = $1
        OR EXISTS (
          SELECT 1 FROM employees member
          JOIN employees lead ON lead.user_id = $1
          WHERE member.user_id = task."ownerUserId"
            AND member.reporting_manager_id = lead.employee_code
        )
      )`,
      params: [user.id],
    };
  }
  if (user?.role === 'employee') {
    return {
      clause: `(
        EXISTS (
          SELECT 1 FROM employees scoped_employee
          WHERE scoped_employee.user_id = $1 AND LOWER(scoped_employee.full_name) = LOWER(task."assignedEmployee")
        )
        OR task."ownerUserId" = $1
      )`,
      params: [user.id],
    };
  }
  if (user?.role === 'client') return { clause: `COALESCE(task."isPersonal", FALSE) = FALSE AND EXISTS (SELECT 1 FROM client_management_records scoped_client
    JOIN users scoped_user ON scoped_user.id=$1
    WHERE scoped_client.record_type='client' AND scoped_client.deleted=FALSE
      AND LOWER(scoped_client.payload->>'email')=LOWER(scoped_user.email)
      AND (task."clientCode"=scoped_client.id OR LOWER(task."clientName")=LOWER(scoped_client.payload->>'companyName')))`, params: [user.id] };
  return { clause: 'FALSE', params: [] };
};

// GET: All tasks
export const getAllTasks = async (req, res) => {
  try {
    await ensureTaskExtraColumns();
    const scope = getTaskScope(req.user);
    const result = await pool.query(
      `SELECT task.* FROM tasks task WHERE ${scope.clause} ORDER BY task."createdAt" DESC`, scope.params,
    );
    const tasks = result.rows.map(mapTaskRow);

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tasks.',
    });
  }
};

// GET: Single task by ID (UUID or TSK-xxxx)
export const getTaskById = async (req, res) => {
  try {
    const lookup = String(req.params.id || '').trim();
    const scope = getTaskScope(req.user);
    const result = await pool.query(
      `SELECT task.* FROM tasks task WHERE (task.id::text = $${scope.params.length + 1} OR task."taskId" = $${scope.params.length + 1}) AND ${scope.clause} LIMIT 1`,
      [...scope.params, lookup],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    res.status(200).json({
      success: true,
      task: mapTaskRow(result.rows[0]),
    });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch task.',
    });
  }
};

// POST: Create task
export const createTask = async (req, res) => {
  const isPersonal = Boolean(req.body?.isPersonal);
  if (!isPersonal && !['super_admin', 'admin', 'team_lead'].includes(req.user?.role)) {
    return res.status(403).json({ success: false, message: 'Only administrators and team leads can create organization tasks.' });
  }
  try {
    await ensureTaskExtraColumns();
    const {
      taskId,
      id: rawId,
      title,
      description,
      department,
      category,
      progress,
      clientId,
      clientName,
      projectId,
      projectName,
      teamId,
      teamLeadId,
      teamLeadName,
      assignedEmployee,
      priority,
      status,
      startDate,
      dueDate,
      clientApprovalRequired,
      attachments,
      deliverables,
      reviewHistory,
      timeline,
    } = req.body || {};

    const resolvedDepartment = isPersonal
      ? String(department || category || 'Personal').trim()
      : String(department || '').trim();

    if (!title || !resolvedDepartment || !dueDate) {
      return res.status(400).json({
        success: false,
        message: 'Title, department, and due date are required.',
      });
    }

    let resolvedTaskCode = String(taskId || rawId || '').trim();
    if (resolvedTaskCode) {
      const exists = await pool.query(
        `SELECT 1 FROM tasks WHERE "taskId" = $1 LIMIT 1`,
        [resolvedTaskCode],
      );
      if (exists.rows.length > 0) {
        resolvedTaskCode = await generateNextTaskCode();
      }
    } else {
      resolvedTaskCode = await generateNextTaskCode();
    }

    let selfEmp = null;
    if (isPersonal) {
      const selfRes = await pool.query(
        `SELECT e.full_name, e.department, e.team_id, e.team_name, e.reporting_manager_id, e.reporting_manager_name,
                lead.user_id AS lead_user_id
         FROM employees e
         LEFT JOIN employees lead ON lead.employee_code = e.reporting_manager_id
         WHERE e.user_id = $1
         LIMIT 1`,
        [req.user.id],
      );
      selfEmp = selfRes.rows[0] || null;
    }

    const dbClientId = isPersonal ? null : await resolveOptionalUuid('clients', clientId);
    const dbProjectId = isPersonal ? null : await resolveOptionalUuid('projects', projectId);
    const dbTeamId = isPersonal ? null : await resolveOptionalUuid('teams', teamId);
    const dbTeamLeadId = isPersonal
      ? selfEmp?.lead_user_id || req.user.id
      : await resolveTeamLeadUserId(teamLeadId, teamLeadName, req.user?.id);

    if (!dbTeamLeadId) {
      return res.status(400).json({
        success: false,
        message: 'No valid user found to assign as Team Lead in database.',
      });
    }

    const createdById =
      req.user?.id && UUID_RE.test(String(req.user.id))
        ? req.user.id
        : dbTeamLeadId;

    const dbPriority = PRIORITY_TO_DB[priority] || 'medium';
    const dbStatus = STATUS_TO_DB[status] || 'pending';

    const defaultTimeline =
      Array.isArray(timeline) && timeline.length > 0
        ? timeline
        : [
            {
              id: `tl-${Date.now()}`,
              text: `Task created and assigned to ${teamLeadName || 'Team Lead'} (${department}).`,
              timestamp: new Date().toLocaleString('en-US', {
                month: 'short',
                day: '2-digit',
                year: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
              }),
            },
          ];

    const insertResult = await pool.query(
      `INSERT INTO tasks (
        id,
        "taskId",
        title,
        description,
        department,
        "clientId",
        "clientCode",
        "clientName",
        "projectId",
        "projectCode",
        "projectName",
        "teamId",
        "teamLeadId",
        "teamLeadCode",
        "teamLeadName",
        "employeeId",
        "assignedEmployee",
        priority,
        status,
        "startDate",
        "dueDate",
        "clientApprovalRequired",
        "clientChangesRequested",
        attachments,
        deliverables,
        "reviewHistory",
        timeline,
        "isPersonal",
        "category",
        "ownerUserId",
        "progress",
        "createdById",
        "createdAt",
        "updatedAt"
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15,
        NULL, $16, $17, $18, $19, $20, $21, false,
        $22::jsonb, $23::jsonb, $24::jsonb, $25::jsonb, $26, $27, $28, $29, $30, NOW(), NOW()
      )
      RETURNING *`,
      [
        crypto.randomUUID(),
        resolvedTaskCode,
        String(title).trim(),
        description ? String(description).trim() : null,
        isPersonal ? selfEmp?.department || resolvedDepartment : resolvedDepartment,
        dbClientId,
        isPersonal ? null : clientId ? String(clientId) : null,
        isPersonal ? null : clientName ? String(clientName) : null,
        dbProjectId,
        isPersonal ? null : projectId ? String(projectId) : null,
        isPersonal ? null : projectName ? String(projectName) : null,
        dbTeamId,
        dbTeamLeadId,
        isPersonal ? selfEmp?.reporting_manager_id || null : teamLeadId ? String(teamLeadId) : null,
        isPersonal ? selfEmp?.reporting_manager_name || req.user?.username || 'Self' : teamLeadName ? String(teamLeadName) : null,
        isPersonal ? selfEmp?.full_name || req.user?.username || assignedEmployee || null : assignedEmployee ? String(assignedEmployee) : null,
        dbPriority,
        dbStatus,
        startDate ? new Date(startDate) : null,
        new Date(dueDate),
        isPersonal ? false : Boolean(clientApprovalRequired),
        JSON.stringify(Array.isArray(attachments) ? attachments : []),
        JSON.stringify(Array.isArray(deliverables) ? deliverables : []),
        JSON.stringify(Array.isArray(reviewHistory) ? reviewHistory : []),
        JSON.stringify(defaultTimeline),
        isPersonal,
        category ? String(category).trim() : null,
        isPersonal ? req.user.id : null,
        Number.isFinite(Number(progress)) ? Math.min(100, Math.max(0, Number(progress))) : 0,
        createdById,
      ],
    );

    const createdTask = mapTaskRow(insertResult.rows[0]);
    recordActivity(req, {
      module: 'Tasks', action: 'task_created', entityId: createdTask.id,
      description: `Created ${isPersonal ? 'self-assigned ' : ''}task ${createdTask.title}.`,
      newValue: { title: createdTask.title, status: createdTask.status, priority: createdTask.priority, projectId: createdTask.projectId, clientId: createdTask.clientId, dueDate: createdTask.dueDate },
    });
    if (!isPersonal) {
      if (createdTask.projectId) recordActivity(req, {
        module: 'Projects', action: 'project_task_created', entityId: createdTask.projectId,
        description: `Created task ${createdTask.id} in project ${createdTask.projectName || createdTask.projectId}.`,
        newValue: { taskId: createdTask.id, title: createdTask.title, status: createdTask.status },
      });
      notifyTaskRecipients(createdTask, {
        type: createdTask.projectId ? 'project_task_created' : 'task_assignment', title: 'Task assigned',
        body: `${createdTask.title} was assigned${createdTask.projectName ? ` in ${createdTask.projectName}` : ''}.`,
        module: createdTask.projectId ? 'Projects' : 'Tasks', entityId: createdTask.id, targetRoute: 'tasks', excludeUserId: req.user?.id,
        dedupeKey: `task:${createdTask.id}:created`,
      });
    }

    res.status(201).json({
      success: true,
      message: 'Task created successfully.',
      task: mapTaskRow(insertResult.rows[0]),
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create task.',
    });
  }
};

// PATCH/PUT: Update task
export const updateTask = async (req, res) => {
  try {
    if (!['super_admin', 'admin', 'team_lead', 'employee'].includes(req.user?.role)) return res.status(403).json({ success: false, message: 'This role cannot update tasks.' });
    const lookup = String(req.params.id || '').trim();
    const existingRes = await pool.query(
      `SELECT * FROM tasks WHERE id::text = $1 OR "taskId" = $1 LIMIT 1`,
      [lookup],
    );

    if (existingRes.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    const existing = existingRes.rows[0];
    if (req.user.role === 'team_lead' && !existing.isPersonal && String(existing.teamLeadId || '') !== String(req.user.id)) return res.status(403).json({ success: false, message: 'Team leads can update only their assigned team tasks.' });
    let body = req.body || {};
    if (req.user.role === 'employee') {
      const ownsPersonal = existing.isPersonal && String(existing.ownerUserId || '') === String(req.user.id);
      if (ownsPersonal) {
        body = {
          title: body.title,
          description: body.description,
          priority: body.priority,
          startDate: body.startDate,
          dueDate: body.dueDate,
          category: body.category,
          status: body.status,
          progress: body.progress,
          attachments: body.attachments,
          deliverables: body.deliverables,
          reviewHistory: body.reviewHistory,
          timeline: body.timeline,
        };
      } else {
        const ownsTask = await pool.query('SELECT 1 FROM employees WHERE user_id=$1 AND LOWER(full_name)=LOWER($2) LIMIT 1', [req.user.id, existing.assignedEmployee]);
        if (!ownsTask.rowCount) return res.status(403).json({ success: false, message: 'Employees can update only tasks assigned to them.' });
        body = { status: body.status, progress: body.progress, attachments: body.attachments, deliverables: body.deliverables, reviewHistory: body.reviewHistory, timeline: body.timeline };
      }
    }

    const nextTitle =
      body.title !== undefined ? String(body.title).trim() : existing.title;
    const nextDescription =
      body.description !== undefined
        ? body.description
          ? String(body.description).trim()
          : null
        : existing.description;
    const nextDepartment =
      body.department !== undefined
        ? String(body.department).trim()
        : existing.department;

    const nextClientCode =
      body.clientId !== undefined
        ? body.clientId
          ? String(body.clientId)
          : null
        : existing.clientCode;
    const nextClientId =
      body.clientId !== undefined
        ? await resolveOptionalUuid('clients', body.clientId)
        : existing.clientId;
    const nextClientName =
      body.clientName !== undefined
        ? body.clientName
          ? String(body.clientName)
          : null
        : existing.clientName;

    const nextProjectCode =
      body.projectId !== undefined
        ? body.projectId
          ? String(body.projectId)
          : null
        : existing.projectCode;
    const nextProjectId =
      body.projectId !== undefined
        ? await resolveOptionalUuid('projects', body.projectId)
        : existing.projectId;
    const nextProjectName =
      body.projectName !== undefined
        ? body.projectName
          ? String(body.projectName)
          : null
        : existing.projectName;

    const nextTeamLeadCode =
      body.teamLeadId !== undefined
        ? body.teamLeadId
          ? String(body.teamLeadId)
          : null
        : existing.teamLeadCode;
    const nextTeamLeadName =
      body.teamLeadName !== undefined
        ? body.teamLeadName
          ? String(body.teamLeadName)
          : null
        : existing.teamLeadName;
    const nextTeamLeadId =
      body.teamLeadId !== undefined || body.teamLeadName !== undefined
        ? await resolveTeamLeadUserId(
            nextTeamLeadCode,
            nextTeamLeadName,
            existing.teamLeadId,
          )
        : existing.teamLeadId;

    const nextAssignedEmployee =
      body.assignedEmployee !== undefined
        ? body.assignedEmployee
          ? String(body.assignedEmployee)
          : null
        : existing.assignedEmployee;

    const nextPriority =
      body.priority !== undefined
        ? PRIORITY_TO_DB[body.priority] || existing.priority
        : existing.priority;
    const nextStatus =
      body.status !== undefined
        ? STATUS_TO_DB[body.status] || existing.status
        : existing.status;

    const nextStartDate =
      body.startDate !== undefined
        ? body.startDate
          ? new Date(body.startDate)
          : null
        : existing.startDate;
    const nextDueDate =
      body.dueDate !== undefined && body.dueDate
        ? new Date(body.dueDate)
        : existing.dueDate;

    const nextClientApprovalRequired =
      body.clientApprovalRequired !== undefined
        ? Boolean(body.clientApprovalRequired)
        : existing.clientApprovalRequired;
    const nextClientChangesRequested =
      body.clientChangesRequested !== undefined
        ? Boolean(body.clientChangesRequested)
        : existing.clientChangesRequested;

    const nextAttachments =
      body.attachments !== undefined
        ? body.attachments
        : existing.attachments || [];
    const nextDeliverables =
      body.deliverables !== undefined
        ? body.deliverables
        : existing.deliverables || [];
    const nextReviewHistory =
      body.reviewHistory !== undefined
        ? body.reviewHistory
        : existing.reviewHistory || [];
    const nextTimeline =
      body.timeline !== undefined ? body.timeline : existing.timeline || [];
    const nextCategory =
      body.category !== undefined
        ? body.category
          ? String(body.category).trim()
          : null
        : existing.category;
    const nextProgress =
      body.progress !== undefined && Number.isFinite(Number(body.progress))
        ? Math.min(100, Math.max(0, Number(body.progress)))
        : existing.progress || 0;

    const updatedRes = await pool.query(
      `UPDATE tasks
       SET title = $1,
           description = $2,
           department = $3,
           "clientId" = $4,
           "clientCode" = $5,
           "clientName" = $6,
           "projectId" = $7,
           "projectCode" = $8,
           "projectName" = $9,
           "teamLeadId" = $10,
           "teamLeadCode" = $11,
           "teamLeadName" = $12,
           "assignedEmployee" = $13,
           priority = $14,
           status = $15,
           "startDate" = $16,
           "dueDate" = $17,
           "clientApprovalRequired" = $18,
           "clientChangesRequested" = $19,
           attachments = $20::jsonb,
           deliverables = $21::jsonb,
           "reviewHistory" = $22::jsonb,
           timeline = $23::jsonb,
           "category" = $24,
           "progress" = $25,
           "updatedAt" = NOW()
       WHERE id = $26
       RETURNING *`,
      [
        nextTitle,
        nextDescription,
        nextDepartment,
        nextClientId,
        nextClientCode,
        nextClientName,
        nextProjectId,
        nextProjectCode,
        nextProjectName,
        nextTeamLeadId,
        nextTeamLeadCode,
        nextTeamLeadName,
        nextAssignedEmployee,
        nextPriority,
        nextStatus,
        nextStartDate,
        nextDueDate,
        nextClientApprovalRequired,
        nextClientChangesRequested,
        JSON.stringify(nextAttachments),
        JSON.stringify(nextDeliverables),
        JSON.stringify(nextReviewHistory),
        JSON.stringify(nextTimeline),
        nextCategory,
        nextProgress,
        existing.id,
      ],
    );

    const updatedTask = mapTaskRow(updatedRes.rows[0]);

    // Dynamic performance scoring for task submissions & completions
    if (updatedTask.assignedEmployee) {
      const empRes = await pool.query(
        `SELECT employee_code, user_id FROM employees WHERE LOWER(full_name) = LOWER($1) LIMIT 1`,
        [updatedTask.assignedEmployee],
      );
      const emp = empRes.rows[0];
      if (emp?.employee_code) {
        const prevDelivCount = Array.isArray(existing.deliverables) ? existing.deliverables.length : 0;
        const nextDelivCount = updatedTask.deliverables.length;
        if (nextDelivCount > prevDelivCount) {
          await awardPerformancePoints({
            employeeCode: emp.employee_code,
            userId: emp.user_id,
            category: 'work_submission',
            eventKey: `work_submission:${updatedTask.id}:v${nextDelivCount}`,
            description: `Submitted work for ${updatedTask.id} (${updatedTask.title})`,
          }).catch(() => {});
        }
        if (existing.status !== 'completed' && updatedTask.status === 'Completed') {
          const todayStr = new Date().toISOString().slice(0, 10);
          const onTime = !updatedTask.dueDate || todayStr <= updatedTask.dueDate;
          const pts = SCORE_WEIGHTS.task_completion + (onTime ? SCORE_WEIGHTS.on_time_bonus : 0);
          await awardPerformancePoints({
            employeeCode: emp.employee_code,
            userId: emp.user_id,
            category: 'task_completion',
            points: pts,
            eventKey: `task_completion:${updatedTask.id}`,
            description: `Completed ${updatedTask.id}${onTime ? ' on time' : ''}`,
          }).catch(() => {});
        }
      }
    }

    if (!updatedTask.isPersonal) {
      recordActivity(req, {
        module: 'Tasks', action: 'task_updated', entityId: updatedTask.id,
        description: `Updated task ${updatedTask.title}.`,
        oldValue: { title: existing.title, status: STATUS_TO_UI[existing.status] || existing.status, priority: PRIORITY_TO_UI[existing.priority] || existing.priority, projectId: existing.projectId || existing.projectCode, clientId: existing.clientId || existing.clientCode, dueDate: toIsoDateOnly(existing.dueDate) },
        newValue: { title: updatedTask.title, status: updatedTask.status, priority: updatedTask.priority, projectId: updatedTask.projectId, clientId: updatedTask.clientId, dueDate: updatedTask.dueDate },
      });
      if (updatedTask.projectId) recordActivity(req, {
        module: 'Projects', action: 'project_task_updated', entityId: updatedTask.projectId,
        description: `Updated task ${updatedTask.id} in project ${updatedTask.projectName || updatedTask.projectId}.`,
        oldValue: { taskId: updatedTask.id, title: existing.title, status: STATUS_TO_UI[existing.status] || existing.status },
        newValue: { taskId: updatedTask.id, title: updatedTask.title, status: updatedTask.status },
      });
      notifyTaskRecipients(updatedTask, {
        type: 'task_updated', title: 'Task updated',
        body: `${updatedTask.title} is now ${updatedTask.status}.`,
        module: updatedTask.projectId ? 'Projects' : 'Tasks', entityId: updatedTask.id, targetRoute: 'tasks', excludeUserId: req.user?.id,
        dedupeKey: `task:${updatedTask.id}:updated:${new Date(updatedTask.updatedAt).getTime()}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully.',
      task: mapTaskRow(updatedRes.rows[0]),
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update task.',
    });
  }
};

// DELETE: Delete task
export const deleteTask = async (req, res) => {
  try {
    await ensureTaskExtraColumns();
    const lookup = String(req.params.id || '').trim();
    const existingRes = await pool.query(
      `SELECT * FROM tasks WHERE id::text = $1 OR "taskId" = $1 LIMIT 1`, [lookup],
    );
    if (!existingRes.rowCount) {
      return res.status(404).json({ success: false, message: 'Task not found.' });
    }
    const existingRow = existingRes.rows[0];
    const isPersonalOwner = existingRow.isPersonal && String(existingRow.ownerUserId || '') === String(req.user?.id);
    if (!isPersonalOwner && !['super_admin', 'admin', 'team_lead'].includes(req.user?.role)) {
      return res.status(403).json({ success: false, message: 'Only administrators and team leads can delete organization tasks.' });
    }
    const existing = mapTaskRow(existingRow);
    if (!isPersonalOwner && req.user.role === 'team_lead' && String(existingRow.teamLeadId || '') !== String(req.user.id)) return res.status(403).json({ success: false, message: 'Team leads can delete only their assigned team tasks.' });
    const result = await pool.query(
      `DELETE FROM tasks WHERE id::text = $1 OR "taskId" = $1 RETURNING "taskId"`,
      [lookup],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    recordActivity(req, {
      module: 'Tasks', action: 'task_deleted', entityId: result.rows[0].taskId,
      description: `Deleted task ${existing.title}.`,
      oldValue: { title: existing.title, status: existing.status, projectId: existing.projectId, clientId: existing.clientId },
    });
    if (existing.projectId) recordActivity(req, {
      module: 'Projects', action: 'project_task_deleted', entityId: existing.projectId,
      description: `Deleted task ${existing.id} from project ${existing.projectName || existing.projectId}.`,
      oldValue: { taskId: existing.id, title: existing.title, status: existing.status },
    });
    notifyTaskRecipients(existing, {
      type: 'task_deleted', title: 'Task removed', body: `${existing.title} was removed from your task list.`,
      module: existing.projectId ? 'Projects' : 'Tasks', entityId: existing.id, targetRoute: 'tasks', excludeUserId: req.user?.id,
      dedupeKey: `task:${existing.id}:deleted:${Date.now()}`,
    });

    res.status(200).json({
      success: true,
      message: `${result.rows[0].taskId} deleted.`,
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete task.',
    });
  }
};
