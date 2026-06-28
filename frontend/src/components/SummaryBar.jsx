import React from 'react';

const SummaryBar = ({ summary }) => {
  const cards = [
    { label: 'To Do', count: summary.todo, key: 'todo', color: '#f59e0b' },
    { label: 'In Progress', count: summary.inProgress, key: 'inProgress', color: '#6366f1' },
    { label: 'Completed', count: summary.completed, key: 'completed', color: '#10b981' }
  ];

  const total = summary.todo + summary.inProgress + summary.completed;
  const completedPct = total > 0 ? Math.round((summary.completed / total) * 100) : 0;

  return (
    <div className="summary">
      {cards.map(card => (
        <div className="summary__card" key={card.key} style={{ '--accent': card.color }}>
          <span className="summary__count">{card.count}</span>
          <span className="summary__label">{card.label}</span>
        </div>
      ))}
      <div className="summary__card summary__card--progress">
        <div className="progress-ring">
          <svg viewBox="0 0 40 40" width="56" height="56">
            <circle cx="20" cy="20" r="16" fill="none" stroke="#e5e7eb" strokeWidth="4" />
            <circle
              cx="20" cy="20" r="16"
              fill="none"
              stroke="#10b981"
              strokeWidth="4"
              strokeDasharray={`${completedPct} 100`}
              strokeLinecap="round"
              transform="rotate(-90 20 20)"
              style={{ transition: 'stroke-dasharray 0.5s ease' }}
            />
          </svg>
          <span className="progress-ring__label">{completedPct}%</span>
        </div>
        <span className="summary__label">Done</span>
      </div>
    </div>
  );
};

export default SummaryBar;
