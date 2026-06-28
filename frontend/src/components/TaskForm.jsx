import React, { useState, useEffect } from 'react';

const EMPTY_FORM = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: '',
  tags: ''
};

const TaskForm = ({ onSubmit, editTask, onCancel }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editTask) {
      setForm({
        title: editTask.title || '',
        description: editTask.description || '',
        status: editTask.status || 'todo',
        priority: editTask.priority || 'medium',
        dueDate: editTask.dueDate ? editTask.dueDate.slice(0, 10) : '',
        tags: editTask.tags ? editTask.tags.join(', ') : ''
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editTask]);

  const update = (field, val) => {
    setForm(prev => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    else if (form.title.trim().length < 3) errs.title = 'Title must be at least 3 characters';
    else if (form.title.trim().length > 100) errs.title = 'Title cannot exceed 100 characters';
    if (form.description.length > 500) errs.description = 'Description cannot exceed 500 characters';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSubmitting(true);
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      dueDate: form.dueDate || null,
      tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : []
    };

    const result = await onSubmit(payload);
    setSubmitting(false);

    if (result.success) {
      setForm(EMPTY_FORM);
      setErrors({});
    } else if (result.errors) {
      const errMap = {};
      result.errors.forEach(e => { errMap[e.field] = e.message; });
      setErrors(errMap);
    }
  };

  return (
    <div className="task-form-wrapper">
      <h2 className="task-form__title">{editTask ? '✏️ Edit Task' : '+ New Task'}</h2>
      <form className="task-form" onSubmit={handleSubmit} noValidate>

        <div className="form-group">
          <label className="label" htmlFor="title">Title <span className="required">*</span></label>
          <input
            id="title"
            type="text"
            className={`input ${errors.title ? 'input--error' : ''}`}
            placeholder="What needs to be done?"
            value={form.title}
            onChange={e => update('title', e.target.value)}
            maxLength={100}
          />
          {errors.title && <span className="error-msg">{errors.title}</span>}
          <span className="char-count">{form.title.length}/100</span>
        </div>

        <div className="form-group">
          <label className="label" htmlFor="description">Description</label>
          <textarea
            id="description"
            className={`input textarea ${errors.description ? 'input--error' : ''}`}
            placeholder="Add more details…"
            value={form.description}
            onChange={e => update('description', e.target.value)}
            rows={3}
            maxLength={500}
          />
          {errors.description && <span className="error-msg">{errors.description}</span>}
          <span className="char-count">{form.description.length}/500</span>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="label" htmlFor="status">Status</label>
            <select id="status" className="input select" value={form.status} onChange={e => update('status', e.target.value)}>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="form-group">
            <label className="label" htmlFor="priority">Priority</label>
            <select id="priority" className="input select" value={form.priority} onChange={e => update('priority', e.target.value)}>
              <option value="low">🟢 Low</option>
              <option value="medium">🟡 Medium</option>
              <option value="high">🔴 High</option>
            </select>
          </div>

          <div className="form-group">
            <label className="label" htmlFor="dueDate">Due Date</label>
            <input
              id="dueDate"
              type="date"
              className="input"
              value={form.dueDate}
              onChange={e => update('dueDate', e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="label" htmlFor="tags">Tags <span className="hint">(comma-separated)</span></label>
          <input
            id="tags"
            type="text"
            className="input"
            placeholder="e.g. frontend, urgent, bug"
            value={form.tags}
            onChange={e => update('tags', e.target.value)}
          />
        </div>

        <div className="form-actions">
          {editTask && (
            <button type="button" className="btn btn--ghost" onClick={onCancel}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? 'Saving…' : editTask ? 'Save Changes' : 'Create Task'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
