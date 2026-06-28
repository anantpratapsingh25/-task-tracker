import React from 'react';

const FilterBar = ({ filters, setFilters, onClearCompleted }) => {
  const update = (key, val) => setFilters(prev => ({ ...prev, [key]: val }));

  return (
    <div className="filter-bar">
      <div className="filter-bar__search">
        <span className="filter-bar__search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search tasks…"
          value={filters.search}
          onChange={e => update('search', e.target.value)}
          className="input filter-bar__input"
        />
        {filters.search && (
          <button className="filter-bar__clear-search" onClick={() => update('search', '')}>✕</button>
        )}
      </div>

      <div className="filter-bar__controls">
        <select
          className="input select"
          value={filters.status}
          onChange={e => update('status', e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <select
          className="input select"
          value={filters.priority}
          onChange={e => update('priority', e.target.value)}
        >
          <option value="">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select
          className="input select"
          value={filters.sort}
          onChange={e => update('sort', e.target.value)}
        >
          <option value="-createdAt">Newest First</option>
          <option value="createdAt">Oldest First</option>
          <option value="-dueDate">Due Date ↓</option>
          <option value="dueDate">Due Date ↑</option>
          <option value="title">Title A–Z</option>
          <option value="-title">Title Z–A</option>
        </select>

        {(filters.status || filters.priority || filters.search) && (
          <button
            className="btn btn--ghost btn--sm"
            onClick={() => setFilters(prev => ({ ...prev, status: '', priority: '', search: '' }))}
          >
            Clear filters
          </button>
        )}

        <button className="btn btn--danger btn--sm" onClick={onClearCompleted}>
          🗑 Clear Completed
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
