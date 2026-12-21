/**
 * Centralized mock data & workflow synchronization helpers for Task 1.11 — Reviews & Reports.
 * Connects Task Management submissions, Employee/Attendance Daily Reports, and Client Feedback.
 *
 * IMPORTANT:
 * - Workflow guardrails here demonstrate documented review rules in UI only;
 *   authoritative RBAC, deliverable storage downloads, WhatsApp reminders,
 *   and ExcelJS / PDFKit report generation must be enforced by the backend.
 */

import { ATTENDANCE_REFERENCE_TODAY, resolveAttendanceRecord } from './attendanceData';

export const REVIEW_STATUS_LABELS = [
  'Submitted',
  'Pending Internal Review',
  'Changes Requested',
  'Internally Approved',
  'Client Review',
  'Completed',
];

export const DAILY_REPORT_STATUSES = ['Submitted', 'Pending', 'Missing'];
export const FEEDBACK_OUTCOMES = ['Approved', 'Changes Requested', 'Rejected'];

export function mapTaskToReviewStatus(task) {
  if (!task) return 'Submitted';
  switch (task.status) {
    case 'Submitted':
      return 'Submitted';
    case 'Internal Review':
      return 'Pending Internal Review';
    case 'Changes Requested':
      return 'Changes Requested';
    case 'Client Review':
      return 'Client Review';
    case 'Completed':
      return 'Completed';
    default:
      return task.status;
  }
}

const SUBMISSION_META_BY_TASK = {
  'TSK-1041': {
    submittedAt: 'Dec 17, 2026 · 02:40 PM',
    submittedDate: '2026-12-17',
    submissionNotes:
      'Uploaded final 1080x1350 holiday carousel frames and updated CTA copy per Brand Studio brief.',
    revisions: [
      {
        version: 'v1',
        date: 'Dec 16, 2026 · 05:15 PM',
        note: 'Initial carousel frames uploaded for internal typography check.',
      },
      {
        version: 'v2',
        date: 'Dec 17, 2026 · 02:40 PM',
        note: 'Finalized typography spacing; approved internally and routed to Client Review.',
      },
    ],
  },
  'TSK-1042': {
    submittedAt: 'Dec 16, 2026 · 05:20 PM',
    submittedDate: '2026-12-16',
    submissionNotes:
      'Verified 14 synced Google Sheets onboarding columns and attached staging workspace audit PDF.',
    revisions: [
      {
        version: 'v1',
        date: 'Dec 16, 2026 · 05:20 PM',
        note: 'Submitted onboarding verification report for Siddharth Rao internal review.',
      },
    ],
  },
  'TSK-1045': {
    submittedAt: 'Dec 14, 2026 · 04:10 PM',
    submittedDate: '2026-12-14',
    submissionNotes:
      'Updated H2 keyword clustering and clinical FAQ copy for Harbor Health landing pages.',
    revisions: [
      {
        version: 'v1',
        date: 'Dec 14, 2026 · 04:10 PM',
        note: 'Initial SEO copy submitted; forwarded to Harbor Health for review.',
      },
      {
        version: 'v2 (Pending)',
        date: 'Dec 16, 2026 · 01:10 PM',
        note: 'Client requested softer medical phrasing in section 3 and footer disclaimer.',
      },
    ],
  },
  'TSK-1046': {
    submittedAt: 'Dec 18, 2026 · 11:20 AM',
    submittedDate: '2026-12-18',
    submissionNotes:
      'Documented qualification triggers and handoff payload from Sales Pipeline Converted leads to Onboarding Requests.',
    revisions: [
      {
        version: 'v1',
        date: 'Dec 18, 2026 · 11:20 AM',
        note: 'Submitted stage automation spec to Neha Verma for Team Lead review.',
      },
    ],
  },
  'TSK-1047': {
    submittedAt: 'Dec 13, 2026 · 03:50 PM',
    submittedDate: '2026-12-13',
    submissionNotes:
      'Compiled November GA4 organic conversion gains and landing page performance benchmark deck.',
    revisions: [
      {
        version: 'v1',
        date: 'Dec 13, 2026 · 03:50 PM',
        note: 'Submitted report; internally approved Dec 14 and client approved Dec 15.',
      },
    ],
  },
  'TSK-1050': {
    submittedAt: 'Dec 13, 2026 · 06:05 PM',
    submittedDate: '2026-12-13',
    submissionNotes:
      'Reconciled all 18 December vendor invoices and payout UTR schedule in workbook.',
    revisions: [
      {
        version: 'v1',
        date: 'Dec 13, 2026 · 06:05 PM',
        note: 'Submitted payout workbook; internally approved Dec 14.',
      },
    ],
  },
  'TSK-1031': {
    submittedAt: 'Dec 04, 2026 · 11:30 AM',
    submittedDate: '2026-12-04',
    submissionNotes:
      'Packaged Figma template variants and export presets for Northstar Q4 drop announcements.',
    revisions: [
      {
        version: 'v1',
        date: 'Dec 04, 2026 · 11:30 AM',
        note: 'Approved by Team Lead and Northstar Retail stakeholder.',
      },
    ],
  },
  'TSK-1051': {
    submittedAt: 'Dec 18, 2026 · 11:45 AM',
    submittedDate: '2026-12-18',
    submissionNotes:
      'Uploaded 4 social carousel aspect-ratio variants in festive-carousel-variants.zip for Brand Studio review.',
    revisions: [
      {
        version: 'v1',
        date: 'Dec 18, 2026 · 11:45 AM',
        note: 'Submitted by Karan Nair to Riya Kulkarni for Team Lead review.',
      },
    ],
  },
  'TSK-1056': {
    submittedAt: 'Dec 18, 2026 · 09:55 AM',
    submittedDate: '2026-12-18',
    submissionNotes:
      'Added +24px horizontal safe-area margin on newsletter header and updated Figma master frame.',
    revisions: [
      {
        version: 'v1',
        date: 'Dec 15, 2026 · 04:20 PM',
        note: 'Initial multi-channel banner pack exported; changes requested for 375px safe padding.',
      },
      {
        version: 'v2',
        date: 'Dec 18, 2026 · 09:55 AM',
        note: 'Resubmitted fixed banner package and Figma master link for Internal Review.',
      },
    ],
  },
  'TSK-1057': {
    submittedAt: 'Dec 17, 2026 · 02:10 PM',
    submittedDate: '2026-12-17',
    submissionNotes:
      'Exported initial A1 print poster draft and digital display mockup for storefront review.',
    revisions: [
      {
        version: 'v1',
        date: 'Dec 17, 2026 · 02:10 PM',
        note: 'Changes requested: add 5mm bleed marks and darken CTA contrast strip.',
      },
    ],
  },
};

export function buildSubmissionVersions(task, meta = {}) {
  const employeeName = task.assignedEmployee || `${task.teamLeadName} (Lead)`;
  if (Array.isArray(task.submissionVersions) && task.submissionVersions.length > 0) {
    return task.submissionVersions.map((ver, idx) => ({
      ...ver,
      versionNumber: ver.versionNumber || idx + 1,
      versionLabel: ver.versionLabel || `v${idx + 1}`,
      employeeName: ver.employeeName || employeeName,
      deliverables: Array.isArray(ver.deliverables) ? ver.deliverables : [],
      outcome:
        ver.outcome ||
        (idx === task.submissionVersions.length - 1
          ? mapTaskToReviewStatus(task)
          : 'Changes Requested'),
    }));
  }

  const baseRevisions =
    meta.revisions || [
      {
        version: 'v1',
        date: meta.submittedAt || `${task.dueDate} · 04:00 PM`,
        note: meta.submissionNotes || 'Initial deliverable submission uploaded.',
      },
    ];

  return baseRevisions.map((rev, idx) => {
    const isLast = idx === baseRevisions.length - 1;
    const matchedHistory = (task.reviewHistory || [])[idx] || (isLast ? (task.reviewHistory || [])[0] : null);
    const derivedOutcome =
      matchedHistory?.decision ||
      (isLast ? mapTaskToReviewStatus(task) : 'Changes Requested');

    return {
      id: `subv-${task.id}-${idx + 1}`,
      versionNumber: idx + 1,
      versionLabel: rev.version || `v${idx + 1}`,
      employeeName,
      submittedAt: rev.date || meta.submittedAt || `${task.dueDate} · 04:00 PM`,
      submittedDate: meta.submittedDate || task.startDate || ATTENDANCE_REFERENCE_TODAY,
      submissionNotes:
        isLast && meta.submissionNotes
          ? meta.submissionNotes
          : rev.note || 'Deliverable submission uploaded.',
      completedWorkDescription: '',
      deliverables: isLast ? task.deliverables || [] : [],
      outcome: derivedOutcome,
      reviewer: matchedHistory?.reviewer || task.teamLeadName,
      reviewedAt: matchedHistory?.timestamp || null,
      feedback: matchedHistory?.note || rev.note || '',
    };
  });
}

export function buildTaskReviewRecords(tasks = [], employees = []) {
  const reviewableStatuses = new Set([
    'Submitted',
    'Internal Review',
    'Changes Requested',
    'Client Review',
    'Completed',
  ]);

  const employeeLookup = new Map();
  employees.forEach((emp) => {
    if (emp?.fullName) employeeLookup.set(emp.fullName, emp);
  });

  return tasks
    .filter((t) => reviewableStatuses.has(t.status) || (t.deliverables && t.deliverables.length > 0))
    .map((task) => {
      const meta = SUBMISSION_META_BY_TASK[task.id] || {};
      const submissionVersions = buildSubmissionVersions(task, meta);
      const latestVersion = submissionVersions[submissionVersions.length - 1] || null;
      const reviewStatus = mapTaskToReviewStatus(task);
      const isClientPending =
        task.clientApprovalRequired && task.status === 'Client Review';
      const canReviewInternally =
        task.status === 'Submitted' || task.status === 'Internal Review';
      const employeeName = task.assignedEmployee || `${task.teamLeadName} (Lead)`;
      const matchedEmp = employeeLookup.get(task.assignedEmployee) || null;
      const versionCount = submissionVersions.length;
      const isRevisedSubmission =
        versionCount > 1 || (task.reviewHistory && task.reviewHistory.length > 0 && canReviewInternally);

      return {
        id: `REV-${task.id}`,
        taskId: task.id,
        task,
        title: task.title,
        description: task.description,
        instructions: task.instructions || '',
        priority: task.priority || 'Medium',
        dueDate: task.dueDate || '',
        clientId: task.clientId,
        clientName: task.clientName || 'Internal BizLeap',
        projectId: task.projectId,
        projectName: task.projectName || 'Internal Operations',
        department: task.department,
        employeeId: matchedEmp?.id || null,
        employeeName,
        employeeInitials: matchedEmp?.initials || '',
        employeeAvatarUrl: matchedEmp?.avatarUrl || null,
        employeeDesignation: matchedEmp?.designation || '',
        reviewerName: task.teamLeadName,
        reviewStatus,
        submittedAt:
          latestVersion?.submittedAt || meta.submittedAt || `${task.dueDate} · 04:00 PM`,
        submittedDate:
          latestVersion?.submittedDate ||
          meta.submittedDate ||
          task.startDate ||
          ATTENDANCE_REFERENCE_TODAY,
        submissionNotes:
          latestVersion?.submissionNotes ||
          meta.submissionNotes ||
          'Deliverable package uploaded for Team Lead verification and sign-off.',
        completedWorkDescription: latestVersion?.completedWorkDescription || '',
        deliverables: task.deliverables || [],
        attachmentCount: (task.deliverables || []).length,
        submissionVersions,
        submissionVersionCount: versionCount,
        latestVersionLabel: latestVersion?.versionLabel || `v${Math.max(1, versionCount)}`,
        isRevisedSubmission,
        reviewHistory: task.reviewHistory || [],
        revisions: submissionVersions.map((v) => ({
          version: v.versionLabel,
          date: v.submittedAt,
          note: v.feedback || v.submissionNotes,
        })),
        timeline: task.timeline || [],
        clientApprovalRequired: Boolean(task.clientApprovalRequired),
        isClientPending,
        canReviewInternally,
      };
    });
}

/**
 * Returns only submissions the current Team Lead is authorized to review:
 * scoped to her teams/assigned team tasks and excluding her own personal submissions
 * (self-approval is never permitted).
 */
export function getAuthorizedTeamReviews(
  tasks = [],
  { leadName = '', authorizedTeamIds = new Set(), teamEmployeeNames = new Set(), employees = [] },
) {
  const allReviews = buildTaskReviewRecords(tasks, employees);
  return allReviews.filter((rev) => {
    const task = rev.task;
    if (!task) return false;
    if (!task.assignedEmployee || task.assignedEmployee === leadName) return false;
    return (
      task.teamLeadName === leadName ||
      (task.teamId && authorizedTeamIds.has(task.teamId)) ||
      teamEmployeeNames.has(task.assignedEmployee)
    );
  });
}

/**
 * Applies a Team Lead / Reviewer decision cleanly while enforcing:
 * - Self-approval prohibition
 * - Mandatory written feedback when requesting changes (>= 10 characters)
 * - No bypassing required client approval
 * - Full version history preservation
 * - Notification event preparation for Employee and Client portals
 */
export function applyTaskReviewDecision({
  task,
  decisionType,
  comment = '',
  reviewerName = 'Riya Kulkarni',
  reviewerRoleLabel = 'Team Lead',
  timestampLabel = 'Dec 18, 2026 · Just now',
}) {
  if (!task) {
    return { error: 'Submission record not found.' };
  }

  if (task.assignedEmployee && task.assignedEmployee === reviewerName) {
    return {
      error: 'Self-approval is blocked: you cannot approve or review your own submitted work.',
    };
  }

  const trimmedComment = (comment || '').trim();
  if (decisionType === 'changes' && trimmedComment.length < 10) {
    return {
      error: 'Please enter meaningful revision feedback (at least 10 characters) before requesting changes.',
    };
  }

  if (
    (decisionType === 'approve-internal' || decisionType === 'changes') &&
    task.status !== 'Submitted' &&
    task.status !== 'Internal Review'
  ) {
    return {
      error: `Task ${task.id} is currently ${task.status} and cannot be reviewed internally in this stage.`,
    };
  }

  const reviewerStamp = `${reviewerName} (${reviewerRoleLabel})`;
  let nextStatus = task.status;
  let nextProgress = task.progress;
  let historyDecision = '';
  let timelineText = '';
  let versionOutcome = '';
  const notificationEvents = [];

  if (decisionType === 'start-internal') {
    nextStatus = 'Internal Review';
    historyDecision = 'In Internal Review';
    versionOutcome = 'Pending Internal Review';
    timelineText = `${reviewerName} moved submission to Internal Review.`;
  } else if (decisionType === 'approve-internal') {
    historyDecision = 'Approved Internally';
    versionOutcome = 'Approved Internally';
    if (task.clientApprovalRequired) {
      nextStatus = 'Client Review';
      nextProgress = 95;
      timelineText = `${reviewerName} approved work internally and routed deliverable to Client Review (${task.clientName || 'Client'}).`;
      notificationEvents.push(
        {
          targetRole: 'employee',
          recipientName: task.assignedEmployee,
          category: 'Task Approved',
          title: `Work approved internally: ${task.id}`,
          detail: `${reviewerName} approved "${task.title}" and forwarded it to Client Review.`,
          moduleRouteId: 'my-tasks',
          relatedRecordId: task.id,
          iconName: 'reviews-reports',
        },
        {
          targetRole: 'client',
          recipientName: task.clientName || 'Client Portal',
          category: 'Client Review',
          title: `Deliverable ready for Client Review: ${task.title}`,
          detail: `${task.id} approved by ${reviewerName} and queued for ${task.clientName || 'Client'} sign-off.`,
          moduleRouteId: 'tasks',
          relatedRecordId: task.id,
          iconName: 'clients',
        },
      );
    } else {
      nextStatus = 'Completed';
      nextProgress = 100;
      timelineText = `${reviewerName} approved work internally and marked ${task.id} Completed.`;
      notificationEvents.push({
        targetRole: 'employee',
        recipientName: task.assignedEmployee,
        category: 'Task Completed',
        title: `Submission approved & completed: ${task.id}`,
        detail: `${reviewerName} approved "${task.title}". Task is now marked Completed.`,
        moduleRouteId: 'my-tasks',
        relatedRecordId: task.id,
        iconName: 'reviews-reports',
      });
    }
  } else if (decisionType === 'changes') {
    nextStatus = 'Changes Requested';
    nextProgress = 65;
    historyDecision = 'Changes Requested';
    versionOutcome = 'Changes Requested';
    timelineText = `${reviewerName} requested revisions from ${task.assignedEmployee || 'assignee'}: ${trimmedComment}`;
    notificationEvents.push({
      targetRole: 'employee',
      recipientName: task.assignedEmployee,
      category: 'Changes Requested',
      title: `Revision requested on ${task.id}`,
      detail: `${reviewerName} requested changes on "${task.title}": ${trimmedComment}`,
      moduleRouteId: 'my-tasks',
      relatedRecordId: task.id,
      iconName: 'reviews-reports',
    });
  }

  const existingVersions = buildSubmissionVersions(task, SUBMISSION_META_BY_TASK[task.id] || {});
  const updatedVersions = existingVersions.map((ver, idx) =>
    idx === existingVersions.length - 1
      ? {
          ...ver,
          outcome: versionOutcome || ver.outcome,
          reviewer: reviewerStamp,
          reviewedAt: timestampLabel,
          feedback:
            trimmedComment ||
            (decisionType === 'approve-internal'
              ? 'Approved internally without additional changes.'
              : ver.feedback),
        }
      : ver,
  );

  const updatedTask = {
    ...task,
    status: nextStatus,
    progress: typeof nextProgress === 'number' ? nextProgress : task.progress,
    submissionVersions: updatedVersions,
    reviewHistory: [
      ...(task.reviewHistory || []),
      {
        id: `rev-${Date.now()}`,
        version: updatedVersions[updatedVersions.length - 1]?.versionLabel || 'v1',
        reviewer: reviewerStamp,
        decision: historyDecision,
        note: trimmedComment || `Moved to ${nextStatus}.`,
        timestamp: timestampLabel,
      },
    ],
    timeline: [
      ...(task.timeline || []),
      { id: `tl-${Date.now()}`, text: timelineText, timestamp: timestampLabel },
    ],
  };

  return {
    updatedTask,
    nextStatus,
    notificationEvents,
    timelineText,
  };
}

const DAILY_REPORT_CONTENT_TEMPLATES = [
  {
    completedActivities: [
      'Finalized sprint deliverables and uploaded assets to shared task queue.',
      'Completed cross-team QA checks and updated status timeline.',
    ],
    workInProgress: 'Preparing Q1 milestone handoff checklist for Team Lead sign-off.',
    progressUpdates: '85% of assigned weekly story points completed ahead of Friday close.',
    challenges: '',
    leadNotes: 'Clear execution and timely handoff documentation.',
  },
  {
    completedActivities: [
      'Validated client onboarding inputs and verified staging configuration.',
      'Closed 2 review feedback items with updated attachments.',
    ],
    workInProgress: 'Drafting API field validation notes for next review cycle.',
    progressUpdates: 'On track for Dec 20 milestone completion.',
    challenges: 'Awaiting client sign-off on final copy revision before scheduling.',
    leadNotes: 'Follow-up note shared with Client Manager.',
  },
  {
    completedActivities: [
      'Completed scheduled client campaign updates and analytics export.',
      'Coordinated design variations across Brand Studio deliverables.',
    ],
    workInProgress: 'Reviewing holiday campaign asset checklist.',
    progressUpdates: 'All assigned today deliverables submitted prior to 5:30 PM.',
    challenges: '',
    leadNotes: '',
  },
];

/**
 * Builds synchronized Daily Employee Work Reports connected to Employee Management,
 * Attendance & Leave records, and Task Management completed counts.
 * Respects deadline rule: does not mark reports Missing before cutoff deadline on Dec 18.
 */
export function buildDailyWorkReports({
  employees = [],
  tasks = [],
  attendanceRecords = {},
  reportDate = ATTENDANCE_REFERENCE_TODAY,
}) {
  const reports = [];

  employees.forEach((emp, idx) => {
    const attRec = resolveAttendanceRecord(emp, reportDate, attendanceRecords);
    if (
      attRec.status === 'Leave' ||
      attRec.status === 'Weekly Off' ||
      attRec.status === 'Absent' ||
      attRec.status === 'Unrecorded'
    ) {
      return;
    }

    let reportStatus = attRec.reportStatus === 'Submitted' ? 'Submitted' : 'Pending';
    const isPastDate = reportDate < ATTENDANCE_REFERENCE_TODAY;

    // Only label a report as Missing when past its submission deadline (e.g. past working day without checkout report)
    if (isPastDate && emp.id === 'EMP-1025' && reportDate === '2026-12-16') {
      reportStatus = 'Missing';
    } else if (isPastDate && attRec.reportStatus !== 'Submitted') {
      reportStatus = 'Missing';
    }

    const empTasks = tasks.filter(
      (t) =>
        t.assignedEmployee === emp.fullName ||
        (t.teamLeadName === emp.fullName && !t.assignedEmployee),
    );
    const completedTaskCount = empTasks.filter((t) => t.status === 'Completed').length;
    const tpl = DAILY_REPORT_CONTENT_TEMPLATES[idx % DAILY_REPORT_CONTENT_TEMPLATES.length];

    const submissionTime =
      reportStatus === 'Submitted'
        ? attRec.checkOut
          ? `${attRec.checkOut}`
          : '18:10'
        : '—';

    reports.push({
      id: `DR-${emp.id}-${reportDate}`,
      employeeId: emp.id,
      employeeName: emp.fullName,
      employeeInitials: emp.initials,
      employeeAvatarUrl: emp.avatarUrl,
      designation: emp.designation,
      department: emp.department,
      teamName: emp.teamName,
      reportDate,
      submissionTime,
      reportStatus,
      completedTaskCount,
      relatedTasks: empTasks.slice(0, 4),
      completedActivities:
        reportStatus === 'Submitted'
          ? tpl.completedActivities
          : ['No activities submitted yet for this reporting date.'],
      workInProgress:
        reportStatus === 'Submitted'
          ? tpl.workInProgress
          : 'Employee must submit daily report prior to manual checkout.',
      progressUpdates:
        reportStatus === 'Submitted'
          ? tpl.progressUpdates
          : reportStatus === 'Missing'
            ? 'Missed 7:00 PM submission deadline on completed workday.'
            : 'Submission window remains open prior to manual checkout.',
      challenges: reportStatus === 'Submitted' ? tpl.challenges : '',
      leadNotes:
        reportStatus === 'Submitted'
          ? tpl.leadNotes
          : '',
      checkoutBlockedNote:
        reportStatus !== 'Submitted'
          ? 'Checkout requires daily work report submission per attendance policy.'
          : 'Daily report submitted; manual checkout permitted.',
    });
  });

  return reports;
}

export const INITIAL_CLIENT_FEEDBACK = [
  {
    id: 'FB-601',
    clientId: 'cli-3',
    clientName: 'Harbor Health',
    projectId: 'prj-3',
    projectName: 'SEO & Growth Retainer',
    taskId: 'TSK-1045',
    deliverableName: 'harbor-landing-copy-v1.docx',
    feedbackDate: '2026-12-16',
    outcome: 'Changes Requested',
    summary: 'Soften clinical efficacy wording in section 3 and add updated compliance disclaimer.',
    fullComments:
      'The overall structure and keyword alignment are strong. Before publishing on the clinic landing pages, legal review asked us to soften the phrasing in section 3 and include the updated 2026 regional disclaimer footer.',
    assignedTeam: 'SEO & Growth',
    revisions: [
      { version: 'v1', date: 'Dec 14, 2026', note: 'Submitted landing copy draft for client audit.' },
      { version: 'Revision Requested', date: 'Dec 16, 2026', note: 'Legal compliance comment added by Dr. Kabir Sen.' },
    ],
  },
  {
    id: 'FB-602',
    clientId: 'cli-3',
    clientName: 'Harbor Health',
    projectId: 'prj-3',
    projectName: 'SEO & Growth Retainer',
    taskId: 'TSK-1047',
    deliverableName: 'harbor-nov-growth-report.pdf',
    feedbackDate: '2026-12-15',
    outcome: 'Approved',
    summary: 'Approved November organic traffic and conversion summary for Q4 archive.',
    fullComments:
      'All clinic traffic figures reconcile cleanly with our internal appointment booking telemetry. Approved to finalize and archive for Q4 stakeholder distribution.',
    assignedTeam: 'SEO & Growth',
    revisions: [
      { version: 'v1', date: 'Dec 13, 2026', note: 'Submitted by Rohan Desai and verified by Ananya Sharma.' },
      { version: 'Client Approved', date: 'Dec 15, 2026', note: 'Approved by Harbor Health Marketing.' },
    ],
  },
  {
    id: 'FB-603',
    clientId: 'cli-1',
    clientName: 'Northstar Retail',
    projectId: 'prj-1',
    projectName: 'Q4 Brand Campaign Rollout',
    taskId: 'TSK-1031',
    deliverableName: 'q4-social-templates.zip',
    feedbackDate: '2026-12-04',
    outcome: 'Approved',
    summary: 'Approved modular Q4 social launch templates for flagship campaign rollout.',
    fullComments:
      'Clean hierarchy and crisp brand contrast across carousel and story presets. Ready to reuse across December promotional drops.',
    assignedTeam: 'Brand Studio',
    revisions: [
      { version: 'v1', date: 'Dec 04, 2026', note: 'Approved by Nikhil Malhotra (VP Marketing).' },
    ],
  },
  {
    id: 'FB-604',
    clientId: 'cli-2',
    clientName: 'Verve Logistics',
    projectId: 'prj-2',
    projectName: 'Client Portal Onboarding Sync',
    taskId: 'TSK-1042',
    deliverableName: 'verve-staging-data-mapping-v0.pdf',
    feedbackDate: '2026-12-12',
    outcome: 'Rejected',
    summary: 'Rejected initial warehouse region field mapping due to legacy ERP branch codes.',
    fullComments:
      'The initial warehouse code mapping referenced deprecated 2024 hub identifiers. Please regenerate the verification matrix using our updated West Zone hub codes supplied via Google Form intake.',
    assignedTeam: 'Client Onboarding',
    revisions: [
      { version: 'v0', date: 'Dec 12, 2026', note: 'Rejected by Verve Operations due to legacy branch codes.' },
      { version: 'v1 Resubmitted', date: 'Dec 16, 2026', note: 'Updated report submitted to Internal Review (TSK-1042).' },
    ],
  },
];
