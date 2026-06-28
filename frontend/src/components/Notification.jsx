import React from 'react';

const Notification = ({ notification }) => {
  if (!notification) return null;

  return (
    <div className={`notification notification--${notification.type}`}>
      <span className="notification__icon">
        {notification.type === 'success' ? '✓' : '✕'}
      </span>
      {notification.message}
    </div>
  );
};

export default Notification;
