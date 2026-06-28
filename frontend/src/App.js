import React, { useState } from 'react';
import useTasks from './hooks/useTasks';
import SummaryBar from './components/SummaryBar';
import FilterBar from './components/FilterBar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Notification from './components/Notification';
import './App.css';

function App() {
  const {
    tasks, summary, loading, error, notification,
    filters, setFilters,
    createTask, updateTask, patchTask, deleteTask, deleteCompleted
  } = useTasks();

  const [editTask, setEditTask] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleEdit = (task) => {
    setEditTask(task);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (data) => {
    if (editTask) {
      const result = await updateTask(editTask._id, data);
      if (result.success) { setEditTask(null); setShowForm(false); }
      return result;
    } else {
      const result = await createTask(data);
      if (result.success) setShowForm(false);
      return result;
    }
  };

  const handleCancel = () => {
    setEditTask(null);
    setShowForm(false);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header__inner">
            <div className="header__brand">
              <span className="header__logo">⚡</span>
              <span className="header__name">TaskFlow</span>
            </div>
            <button
              className="btn btn--primary"
              onClick={() => { setShowForm(s => !s); setEditTask(null); }}
            >
              {showForm && !editTask ? '✕ Cancel' : '+ New Task'}
            </button>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          {/* Summary */}
          <SummaryBar summary={summary} />

          {/* Form */}
          {showForm && (
            <TaskForm
              onSubmit={handleSubmit}
              editTask={editTask}
              onCancel={handleCancel}
            />
          )}

          {/* Filters */}
          <FilterBar
            filters={filters}
            setFilters={setFilters}
            onClearCompleted={deleteCompleted}
          />

          {/* Task count */}
          <div className="task-count">
            {loading ? 'Loading…' : `${tasks.length} task${tasks.length !== 1 ? 's' : ''}`}
          </div>

          {/* Task list */}
          <TaskList
            tasks={tasks}
            loading={loading}
            error={error}
            onEdit={handleEdit}
            onDelete={deleteTask}
            onStatusChange={(id, status) => patchTask(id, { status })}
          />
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>TaskFlow — MERN Stack Task Tracker &nbsp;·&nbsp; Built with React, Node.js, Express &amp; MongoDB</p>
        </div>
      </footer>

      {/* Toast notification */}
      <Notification notification={notification} />
    </div>
  );
}

export default App;
