import React from 'react';
import TaskCard from './TaskCard';

const TaskList = ({ tasks, loading, error, onEdit, onDelete, onStatusChange }) => {
  if (loading) {
    return (
      <div className="task-list__state">
        <div className="spinner" />
        <p>Loading tasks…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="task-list__state task-list__state--error">
        <span className="task-list__state-icon">⚠️</span>
        <p>{error}</p>
        <p className="task-list__state-hint">Make sure your backend server is running.</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="task-list__state task-list__state--empty">
        <span className="task-list__state-icon">📭</span>
        <p>No tasks found</p>
        <p className="task-list__state-hint">Create a task or adjust your filters.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
};

export default TaskList;
