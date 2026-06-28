import React, { useState } from 'react';

const PRIORITY_CONFIG = {
  high: { label: 'High', color: '#ef4444', icon: '🔴' },
  medium: { label: 'Medium', color: '#f59e0b', icon: '🟡' },
  low: { label: 'Low', color: '#10b981', icon: '🟢' }
};

const STATUS_CONFIG = {
  'todo': { label: 'To Do', next: 'in-progress', nextLabel: '▶ Start' },
  'in-progress': { label: 'In Progress', next: 'completed', nextLabel: '✓ Done' },
  'completed': { label: 'Completed', next: 'todo', nextLabel: '↩ Reopen' }
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [updating, setUpdating] = useState(false);

  const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const status = STATUS_CONFIG[task.status] || STATUS_CONFIG.todo;

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';
  const dueDateStr = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : null;

  const handleStatusChange = async () => {
    setUpdating(true);
    await onStatusChange(task._id, status.next);
    setUpdating(false);
  };

  const handleDelete = async () => {
    if (!confirmDelete) { setConfirmDelete(true); return; }
    await onDelete(task._id);
  };

  return (
    <div className={`task-card task-card--${task.status} ${isOverdue ? 'task-card--overdue' : ''}`}
      style={{ '--priority-color': priority.color }}>

      {/* Priority stripe */}
      <div className="task-card__stripe" />

      <div className="task-card__header">
        <div className="task-card__meta">
          <span className={`badge badge--status badge--${task.status}`}>{status.label}</span>
          <span className="badge badge--priority">{priority.icon} {priority.label}</span>
        </div>
        <div className="task-card__actions">
          <button
            className="btn btn--icon"
            title="Edit task"
            onClick={() => onEdit(task)}
          >✏️</button>
          <button
            className={`btn btn--icon ${confirmDelete ? 'btn--danger-confirm' : ''}`}
            title={confirmDelete ? 'Click again to confirm delete' : 'Delete task'}
            onClick={handleDelete}
            onBlur={() => setTimeout(() => setConfirmDelete(false), 200)}
          >
            {confirmDelete ? '⚠️ Confirm?' : '🗑️'}
          </button>
        </div>
      </div>

      <h3 className={`task-card__title ${task.status === 'completed' ? 'task-card__title--done' : ''}`}>
        {task.title}
      </h3>

      {task.description && (
        <p className="task-card__desc">{task.description}</p>
      )}

      {task.tags && task.tags.length > 0 && (
        <div className="task-card__tags">
          {task.tags.map(tag => (
            <span key={tag} className="tag">#{tag}</span>
          ))}
        </div>
      )}

      <div className="task-card__footer">
        <div className="task-card__dates">
          {dueDateStr && (
            <span className={`task-card__due ${isOverdue ? 'task-card__due--overdue' : ''}`}>
              {isOverdue ? '⚠️' : '📅'} {dueDateStr}
            </span>
          )}
          <span className="task-card__created">
            Created {new Date(task.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </span>
        </div>

        {task.status !== 'completed' ? (
          <button
            className="btn btn--sm btn--outline"
            onClick={handleStatusChange}
            disabled={updating}
          >
            {updating ? '…' : status.nextLabel}
          </button>
        ) : (
          <button className="btn btn--sm btn--ghost" onClick={handleStatusChange} disabled={updating}>
            {updating ? '…' : '↩ Reopen'}
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
