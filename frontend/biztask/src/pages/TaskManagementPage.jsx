import { useMemo, useState } from 'react';
import KpiCard from '../components/dashboard/KpiCard';
import {
  IconAttendance,
  IconCheckCircle,
  IconFilter,
  IconKanban,
  IconList,
  IconPlus,
  IconSearch,
  IconTasks,
} from '../components/icons/NavIcons';
import DeleteTaskModal from '../components/tasks/DeleteTaskModal';
import TaskDetailsDrawer from '../components/tasks/TaskDetailsDrawer';
import TaskFormDrawer from '../components/tasks/TaskFormDrawer';
import TaskKanbanBoard from '../components/tasks/TaskKanbanBoard';
import TaskListView from '../components/tasks/TaskListView';
import {
  canPerformTaskAction,
  CLIENTS,
  DEPARTMENTS,
  INITIAL_TASKS,
  PROJECTS,
  TASK_PRIORITIES,
  TASK_STATUSES,
  validateStatusTransition,
} from '../data/taskManagementData';

const PAGE_SIZE = 6;

const PRIORITY_RANK = { High: 1, Medium: 2, Low: 3 };

function formatTimestampNow() {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date());
}

export default function TaskManagementPage({
  role,
  tasks: externalTasks,
  clients: externalClients = null,
  employees: externalEmployees = null,
  currentUser = null,
  onTasksChange,
  openCreateSignal,
  onConsumeCreateSignal,
  openTaskIdSignal,
  onConsumeTaskIdSignal,
}) {
  const actorRoleLabel =
    currentUser?.roleTitle || (role === 'admin' ? 'Admin' : 'Super Admin');
  const [localTasks, setLocalTasks] = useState(INITIAL_TASKS);
  const tasks = externalTasks ?? localTasks;
  const setTasks = onTasksChange ?? setLocalTasks;
  const clientFilterOptions = useMemo(() => {
    if (Array.isArray(externalClients) && externalClients.length > 0) {
      return externalClients.map((c) => ({ id: c.id, name: c.companyName || c.name }));
    }
    return CLIENTS;
  }, [externalClients]);
  const liveTeamLeads = useMemo(() => {
    if (!Array.isArray(externalEmployees) || externalEmployees.length === 0) return null;
    const byNameDept = new Set();
    const merged = [];
    // Preserve static tl-* entries first so existing tasks' teamLeadId values stay matched
    externalEmployees
      .filter((e) => e.role === 'Team Lead' && e.status === 'Active')
      .forEach((emp) => {
        const key = `${emp.fullName}::${emp.department}`;
        if (!byNameDept.has(key)) {
          byNameDept.add(key);
          merged.push({ id: emp.id, name: emp.fullName, department: emp.department });
        }
      });
    return merged;
  }, [externalEmployees]);
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'kanban'

  // Filters & sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [clientFilter, setClientFilter] = useState('all');
  const [projectFilter, setProjectFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('due-asc');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Pagination
  const [page, setPage] = useState(1);

  // Drawers & modals
  const [isFormOpen, setIsFormOpen] = useState(() => Boolean(openCreateSignal));
  const [editingTask, setEditingTask] = useState(null);
  const [selectedTaskId, setSelectedTaskId] = useState(() => openTaskIdSignal || null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Feedback banner
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', message: string }

  const canCreate = canPerformTaskAction(role, 'create');
  const canEdit = canPerformTaskAction(role, 'edit');
  const canDelete = canPerformTaskAction(role, 'delete');

  const kpiCounts = useMemo(() => {
    return {
      total: tasks.length,
      inProgress: tasks.filter((t) => t.status === 'In Progress').length,
      pending: tasks.filter((t) => t.status === 'Pending').length,
      completed: tasks.filter((t) => t.status === 'Completed').length,
    };
  }, [tasks]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    departmentFilter !== 'all' ||
    clientFilter !== 'all' ||
    projectFilter !== 'all' ||
    priorityFilter !== 'all' ||
    statusFilter !== 'all';

  const activeFilterCount = [
    departmentFilter !== 'all',
    clientFilter !== 'all',
    projectFilter !== 'all',
    priorityFilter !== 'all',
    statusFilter !== 'all',
  ].filter(Boolean).length;

  const filteredAndSortedTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      if (departmentFilter !== 'all' && task.department !== departmentFilter) return false;
      if (clientFilter !== 'all') {
        if (clientFilter === 'internal' && task.clientId !== null) return false;
        if (clientFilter !== 'internal' && task.clientId !== clientFilter) return false;
      }
      if (projectFilter !== 'all' && task.projectId !== projectFilter) return false;
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;
      if (statusFilter !== 'all' && task.status !== statusFilter) return false;

      if (q) {
        const hay = [
          task.id,
          task.title,
          task.projectName || '',
          task.clientName || '',
          task.department,
          task.teamLeadName,
          task.assignedEmployee || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'due-asc') return (a.dueDate || '').localeCompare(b.dueDate || '');
      if (sortBy === 'due-desc') return (b.dueDate || '').localeCompare(a.dueDate || '');
      if (sortBy === 'priority') return (PRIORITY_RANK[a.priority] || 9) - (PRIORITY_RANK[b.priority] || 9);
      if (sortBy === 'created-desc') return (b.createdAt || '').localeCompare(a.createdAt || '');
      return 0;
    });
  }, [
    tasks,
    searchQuery,
    departmentFilter,
    clientFilter,
    projectFilter,
    priorityFilter,
    statusFilter,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSortedTasks.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedTasks = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredAndSortedTasks.slice(start, start + PAGE_SIZE);
  }, [filteredAndSortedTasks, safePage]);

  const selectedTask = useMemo(
    () => tasks.find((t) => t.id === selectedTaskId) || null,
    [tasks, selectedTaskId],
  );

  const handleClearFilters = () => {
    setSearchQuery('');
    setDepartmentFilter('all');
    setClientFilter('all');
    setProjectFilter('all');
    setPriorityFilter('all');
    setStatusFilter('all');
    setPage(1);
  };

  const handleSaveTask = (formData) => {
    const timestamp = formatTimestampNow();

    if (editingTask) {
      setTasks((prev) =>
        prev.map((item) => {
          if (item.id !== editingTask.id) return item;
          return {
            ...item,
            ...formData,
            timeline: [
              ...(item.timeline || []),
              {
                id: `tl-${Date.now()}`,
                text: `Task details updated by ${actorRoleLabel} (Department: ${formData.department}, Team Lead: ${formData.teamLeadName}).`,
                timestamp,
              },
            ],
          };
        }),
      );
      setFeedback({ type: 'success', message: `${editingTask.id} updated successfully.` });
    } else {
      const nextNum =
        tasks.reduce((maxNum, t) => {
          const parsed = Number(t.id.replace('TSK-', ''));
          return Number.isFinite(parsed) ? Math.max(maxNum, parsed) : maxNum;
        }, 1050) + 1;
      const newId = `TSK-${nextNum}`;

      const newTask = {
        id: newId,
        ...formData,
        assignedEmployee: null, // Team Lead assigns employee per Section 4 workflow
        createdAt: new Date().toISOString(),
        status: 'Pending',
        clientChangesRequested: false,
        deliverables: [],
        reviewHistory: [],
        timeline: [
          {
            id: `tl-${Date.now()}`,
            text: `Task created by ${actorRoleLabel} and assigned to ${formData.teamLeadName} (${formData.department}).`,
            timestamp,
          },
        ],
      };

      setTasks((prev) => [newTask, ...prev]);
      setFeedback({
        type: 'success',
        message: `${newId} created and assigned to ${formData.teamLeadName}.`,
      });
    }

    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleDeleteConfirm = (taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    if (selectedTaskId === taskId) setSelectedTaskId(null);
    setDeleteTarget(null);
    setFeedback({ type: 'success', message: `${taskId} deleted.` });
  };

  const handleTransitionTask = (taskId, targetStatus) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task || task.status === targetStatus) return;

    const validation = validateStatusTransition(task, targetStatus);
    if (!validation.valid) {
      setFeedback({ type: 'error', message: validation.reason });
      return;
    }

    const timestamp = formatTimestampNow();
    setTasks((prev) =>
      prev.map((item) => {
        if (item.id !== taskId) return item;
        const nextTimeline = [
          ...(item.timeline || []),
          {
            id: `tl-${Date.now()}`,
            text: `Status moved from ${item.status} to ${targetStatus}.`,
            timestamp,
          },
        ];
        const nextReviews =
          targetStatus === 'Changes Requested'
            ? [
                ...(item.reviewHistory || []),
                {
                  id: `rev-${Date.now()}`,
                  reviewer:
                    item.status === 'Client Review'
                      ? `${item.clientName || 'Client'} Review`
                      : 'Internal Review',
                  decision: 'Changes Requested',
                  note: 'Revisions requested before final approval.',
                  timestamp,
                },
              ]
            : item.reviewHistory;

        return {
          ...item,
          status: targetStatus,
          clientChangesRequested:
            targetStatus === 'Changes Requested' && item.status === 'Client Review'
              ? true
              : targetStatus === 'Completed'
                ? false
                : item.clientChangesRequested,
          reviewHistory: nextReviews,
          timeline: nextTimeline,
        };
      }),
    );

    setFeedback({
      type: 'success',
      message: `${taskId} moved to ${targetStatus}.`,
    });
  };

  return (
    <div className="flex min-w-0 w-full flex-col gap-[16px]">
      {/* 1. Header & Primary Create Action */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-[22px] sm:text-[24px] font-semibold leading-tight tracking-[-0.015em] text-[#292929]">
            Task Management
          </h2>
          <p className="mt-1 text-[12px] text-[#666662]">
            Assign department tasks to Team Leads and monitor workflow approvals.
          </p>
        </div>

        {canCreate && (
          <button
            type="button"
            onClick={() => {
              setEditingTask(null);
              setIsFormOpen(true);
            }}
            className="inline-flex h-[38px] shrink-0 items-center justify-center gap-2 rounded-[24px] bg-[#292929] px-4 text-[12px] font-medium text-white hover:bg-[#3A3A3A] transition-colors duration-150 cursor-pointer"
          >
            <IconPlus className="w-[15px] h-[15px] text-[#F5D66F]" />
            <span>Create Task</span>
          </button>
        )}
      </section>

      {/* Feedback Banner (Success / Workflow Validation Error) */}
      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={[
            'flex flex-wrap items-center justify-between gap-3 rounded-[14px] border px-4 py-2.5',
            feedback.type === 'error'
              ? 'border-[#E6B8B8] bg-[#FBE4E4] text-[#8E2A2A]'
              : 'border-[#D7CCB1] bg-[#E7DDC5]/65 text-[#292929]',
          ].join(' ')}
        >
          <p className="text-[12px] font-medium">{feedback.message}</p>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-[11px] font-semibold underline underline-offset-2 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 2. KPI Cards */}
      <section
        aria-label="Task summary metrics"
        className="grid grid-cols-1 min-[360px]:grid-cols-2 xl:grid-cols-4 gap-[16px]"
      >
        <KpiCard
          title="All Tasks"
          value={kpiCounts.total}
          subtitle="Total tracked across departments"
          tone="blue"
          icon={<IconTasks className="w-[18px] h-[18px]" />}
        />
        <KpiCard
          title="In Progress"
          value={kpiCounts.inProgress}
          subtitle="Currently active with assignees"
          tone="lavender"
          icon={<IconAttendance className="w-[18px] h-[18px]" />}
        />
        <KpiCard
          title="Pending"
          value={kpiCounts.pending}
          subtitle="Awaiting Team Lead assignment"
          tone="yellow"
          icon={<IconTasks className="w-[18px] h-[18px]" />}
        />
        <KpiCard
          title="Completed"
          value={kpiCounts.completed}
          subtitle="All required approvals done"
          tone="beige"
          icon={<IconCheckCircle className="w-[18px] h-[18px]" />}
        />
      </section>

      {/* 3. Search, Filters, Sort & List/Kanban Toggle */}
      <section
        aria-label="Task filters and view controls"
        className="rounded-[20px] border border-[#E4E1E0] bg-white p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[200px]">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E6E6B]">
              <IconSearch className="w-[15px] h-[15px]" />
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search by task ID, title, project, or assignee..."
              aria-label="Search tasks"
              className="h-[38px] w-full rounded-[24px] border border-[#E4E1E0] bg-[#F8F8F6] pl-9 pr-4 text-[13px] text-[#292929] placeholder:text-[#7A7A76] focus:border-[#292929] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Right Controls: Mobile Filters Toggle + Sort + List/Kanban Switch */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowMobileFilters((p) => !p)}
              aria-expanded={showMobileFilters}
              className="inline-flex md:hidden h-[38px] items-center gap-1.5 rounded-[24px] border border-[#E4E1E0] bg-[#F8F8F6] px-3.5 text-[12px] font-medium text-[#292929] cursor-pointer"
            >
              <IconFilter />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
            </button>

            <div className="relative">
              <label htmlFor="task-sort-select" className="sr-only">
                Sort tasks
              </label>
              <select
                id="task-sort-select"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
                className="h-[38px] rounded-[24px] border border-[#E4E1E0] bg-[#F8F8F6] px-3.5 text-[12px] font-medium text-[#292929] focus:border-[#292929] focus:outline-none cursor-pointer"
              >
                <option value="due-asc">Sort: Due Date (Earliest)</option>
                <option value="due-desc">Sort: Due Date (Latest)</option>
                <option value="priority">Sort: Priority (High &rarr; Low)</option>
                <option value="created-desc">Sort: Creation Date (Newest)</option>
              </select>
            </div>

            <div
              role="group"
              aria-label="View mode"
              className="inline-flex h-[38px] items-center rounded-[24px] border border-[#E4E1E0] bg-[#F8F8F6] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
                className={[
                  'inline-flex h-[28px] items-center gap-1.5 rounded-[24px] px-3 text-[12px] font-medium transition-colors duration-150 cursor-pointer',
                  viewMode === 'list' ? 'bg-[#292929] text-white' : 'text-[#52524E] hover:text-[#292929]',
                ].join(' ')}
              >
                <IconList />
                <span>List</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('kanban')}
                aria-pressed={viewMode === 'kanban'}
                className={[
                  'inline-flex h-[28px] items-center gap-1.5 rounded-[24px] px-3 text-[12px] font-medium transition-colors duration-150 cursor-pointer',
                  viewMode === 'kanban' ? 'bg-[#292929] text-white' : 'text-[#52524E] hover:text-[#292929]',
                ].join(' ')}
              >
                <IconKanban />
                <span>Kanban</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Dropdowns (always visible md+, collapsible on mobile) */}
        <div
          className={[
            showMobileFilters ? 'grid' : 'hidden md:grid',
            'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2.5 pt-1',
          ].join(' ')}
        >
          <select
            aria-label="Filter by department"
            value={departmentFilter}
            onChange={(e) => {
              setDepartmentFilter(e.target.value);
              setPage(1);
            }}
            className="h-[36px] rounded-[14px] border border-[#E4E1E0] bg-[#F8F8F6] px-3 text-[12px] text-[#292929] focus:border-[#292929] focus:outline-none cursor-pointer"
          >
            <option value="all">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by client"
            value={clientFilter}
            onChange={(e) => {
              setClientFilter(e.target.value);
              setPage(1);
            }}
            className="h-[36px] rounded-[14px] border border-[#E4E1E0] bg-[#F8F8F6] px-3 text-[12px] text-[#292929] focus:border-[#292929] focus:outline-none cursor-pointer"
          >
            <option value="all">All Clients</option>
            <option value="internal">Internal (No Client)</option>
            {clientFilterOptions.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by project"
            value={projectFilter}
            onChange={(e) => {
              setProjectFilter(e.target.value);
              setPage(1);
            }}
            className="h-[36px] rounded-[14px] border border-[#E4E1E0] bg-[#F8F8F6] px-3 text-[12px] text-[#292929] focus:border-[#292929] focus:outline-none cursor-pointer"
          >
            <option value="all">All Projects</option>
            {PROJECTS.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by priority"
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value);
              setPage(1);
            }}
            className="h-[36px] rounded-[14px] border border-[#E4E1E0] bg-[#F8F8F6] px-3 text-[12px] text-[#292929] focus:border-[#292929] focus:outline-none cursor-pointer"
          >
            <option value="all">All Priorities</option>
            {TASK_PRIORITIES.map((pri) => (
              <option key={pri} value={pri}>
                {pri}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="h-[36px] rounded-[14px] border border-[#E4E1E0] bg-[#F8F8F6] px-3 text-[12px] text-[#292929] focus:border-[#292929] focus:outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            {TASK_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={!hasActiveFilters}
            onClick={handleClearFilters}
            className="h-[36px] rounded-[24px] border border-[#E4E1E0] bg-[#F8F8F6] px-3 text-[12px] font-medium text-[#292929] hover:border-[#292929] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      </section>

      {/* 4. List View or Kanban Board */}
      {viewMode === 'list' ? (
        <TaskListView
          tasks={paginatedTasks}
          totalFilteredCount={filteredAndSortedTasks.length}
          page={safePage}
          totalPages={totalPages}
          pageSize={PAGE_SIZE}
          onPageChange={setPage}
          onViewDetails={(task) => setSelectedTaskId(task.id)}
          onEditTask={(task) => {
            setEditingTask(task);
            setIsFormOpen(true);
          }}
          onRequestDelete={(task) => setDeleteTarget(task)}
          canEdit={canEdit}
          canDelete={canDelete}
          onClearFilters={handleClearFilters}
        />
      ) : (
        <TaskKanbanBoard
          tasks={filteredAndSortedTasks}
          onSelectTask={(task) => setSelectedTaskId(task.id)}
          onTransitionTask={handleTransitionTask}
        />
      )}

      {/* Create / Edit Drawer */}
      <TaskFormDrawer
        isOpen={isFormOpen}
        editingTask={editingTask}
        clients={externalClients}
        teamLeads={liveTeamLeads}
        onClose={() => {
          setIsFormOpen(false);
          setEditingTask(null);
          if (openCreateSignal) onConsumeCreateSignal();
        }}
        onSave={(formData) => {
          handleSaveTask(formData);
          if (openCreateSignal) onConsumeCreateSignal();
        }}
      />

      {/* Task Details Drawer */}
      <TaskDetailsDrawer
        task={selectedTask}
        onClose={() => {
          setSelectedTaskId(null);
          if (openTaskIdSignal && onConsumeTaskIdSignal) onConsumeTaskIdSignal();
        }}
        onEdit={(task) => {
          setSelectedTaskId(null);
          if (openTaskIdSignal && onConsumeTaskIdSignal) onConsumeTaskIdSignal();
          setEditingTask(task);
          setIsFormOpen(true);
        }}
        onTransitionTask={handleTransitionTask}
        canEdit={canEdit}
      />

      {/* Delete Confirmation Modal */}
      <DeleteTaskModal
        task={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
