import { useState } from 'react';
import { isTaskOverdue, TASK_STATUSES } from '../../data/taskManagementData';
import StatusBadge from '../dashboard/StatusBadge';

function formatShortDate(dateStr) {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/**
 * Responsive 7-stage Kanban board using native HTML5 drag-and-drop.
 * Enforces workflow validation on drop via `onTransitionTask`.
 */
export default function TaskKanbanBoard({
  tasks,
  stages = TASK_STATUSES,
  getTaskStage = (task) => task.status,
  onSelectTask,
  onTransitionTask,
  renderCardActions = null,
}) {
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(null);

  const handleDragStart = (event, taskId) => {
    setDraggedTaskId(taskId);
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', taskId);
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setDragOverStage(null);
  };

  const handleDragOver = (event, stage) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    if (dragOverStage !== stage) {
      setDragOverStage(stage);
    }
  };

  const handleDrop = (event, targetStage) => {
    event.preventDefault();
    const taskId = event.dataTransfer.getData('text/plain') || draggedTaskId;
    setDraggedTaskId(null);
    setDragOverStage(null);
    if (taskId) {
      onTransitionTask(taskId, targetStage);
    }
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden">
      <div className="w-full max-w-full overflow-x-auto pb-2">
      <div className="flex gap-[16px] min-w-max">
        {stages.map((stage) => {
          const columnTasks = tasks.filter((t) => getTaskStage(t) === stage);
          const isDropTarget = dragOverStage === stage;

          return (
            <section
              key={stage}
              aria-label={`${stage} stage`}
              onDragOver={(e) => handleDragOver(e, stage)}
              onDragLeave={() => {
                if (dragOverStage === stage) setDragOverStage(null);
              }}
              onDrop={(e) => handleDrop(e, stage)}
              className={[
                'flex w-[276px] shrink-0 flex-col rounded-[20px] border p-3.5 transition-colors duration-150',
                isDropTarget
                  ? 'border-[#292929] bg-[#F5D66F]/20'
                  : 'border-[#E4E1E0] bg-white',
              ].join(' ')}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E4E1E0]">
                <div className="min-w-0">
                  <h3 className="truncate text-[13px] font-semibold text-[#292929]">
                    {stage}
                  </h3>
                  {stage === 'Client Review' && (
                    <span className="block text-[10px] text-[#7A7A76]">
                      If client approval required
                    </span>
                  )}
                </div>
                <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#F8F8F6] border border-[#E4E1E0] px-2 text-[11px] font-semibold text-[#292929]">
                  {columnTasks.length}
                </span>
              </div>

              {/* Column Cards */}
              <div className="mt-3 flex flex-1 flex-col gap-2.5 min-h-[220px]">
                {columnTasks.length === 0 ? (
                  <div className="flex flex-1 items-center justify-center rounded-[14px] border border-dashed border-[#E4E1E0] bg-[#F8F8F6]/60 p-4 text-center">
                    <p className="text-[11px] text-[#8A8A85]">
                      No tasks in {stage}
                    </p>
                  </div>
                ) : (
                  columnTasks.map((task) => {
                    const overdue = isTaskOverdue(task);
                    const isDragging = draggedTaskId === task.id;
                    const assigneeLabel = task.assignedEmployee
                      ? task.assignedEmployee
                      : `${task.teamLeadName} (TL)`;

                    return (
                      <article
                        key={task.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, task.id)}
                        onDragEnd={handleDragEnd}
                        onClick={() => onSelectTask(task)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectTask(task);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label={`Open details for ${task.title}`}
                        className={[
                          'rounded-[14px] border p-3.5 text-left transition-all duration-150 cursor-grab active:cursor-grabbing',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292929]',
                          isDragging ? 'opacity-50 scale-[0.98]' : 'opacity-100',
                          overdue
                            ? 'border-[#E6B8B8] bg-[#FBE4E4]/20 hover:border-[#8E2A2A]/60'
                            : 'border-[#E4E1E0] bg-[#F8F8F6] hover:border-[#292929]/50 hover:bg-white',
                        ].join(' ')}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-[#6E6E6B]">
                            {task.id}
                          </span>
                          <StatusBadge label={task.priority} />
                        </div>

                        <h4 className="mt-2 text-[13px] font-semibold leading-snug text-[#292929] line-clamp-2">
                          {task.title}
                        </h4>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[#E4E1E0]/80">
                          <span className="truncate max-w-[140px] text-[11px] font-medium text-[#52524E]">
                            {assigneeLabel}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span
                              className={[
                                'text-[11px] font-medium',
                                overdue ? 'text-[#8E2A2A] font-semibold' : 'text-[#666662]',
                              ].join(' ')}
                            >
                              {formatShortDate(task.dueDate)}
                            </span>
                            {overdue && (
                              <span
                                title="Overdue"
                                className="h-2 w-2 rounded-full bg-[#B93838]"
                              />
                            )}
                          </div>
                        </div>

                        {task.clientApprovalRequired && (
                          <div className="mt-2">
                            <span className="inline-flex items-center rounded-full bg-[#E7DDC5]/80 px-2 py-0.5 text-[10px] font-medium text-[#3F3522]">
                              Client approval required
                            </span>
                          </div>
                        )}

                        {renderCardActions && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                            className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-[#E4E1E0]/75 pt-2"
                          >
                            {renderCardActions(task, stage)}
                          </div>
                        )}
                      </article>
                    );
                  })
                )}
              </div>
            </section>
          );
        })}
      </div>
      </div>
    </div>
  );
}
