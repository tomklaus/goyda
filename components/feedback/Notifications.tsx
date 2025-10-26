import React, { useEffect, useState } from 'react';
import './Notifications.css';

export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  duration?: number;
}

interface ToastProps {
  notification: Notification;
  onClose: (id: string) => void;
}

const Toast: React.FC<ToastProps> = ({ notification, onClose }) => {
  const { id, type, message, duration = 5000 } = notification;

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose(id);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [id, duration, onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      case 'info':
        return 'ℹ';
      default:
        return '';
    }
  };

  return (
    <div className={`toast toast-${type}`} role="alert">
      <div className="toast-icon">{getIcon()}</div>
      <div className="toast-message">{message}</div>
      <button
        className="toast-close"
        onClick={() => onClose(id)}
        aria-label="Закрити"
      >
        ✕
      </button>
    </div>
  );
};

interface ToastContainerProps {
  notifications: Notification[];
  onClose: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  notifications,
  onClose,
}) => {
  return (
    <div className="toast-container">
      {notifications.map((notification) => (
        <Toast key={notification.id} notification={notification} onClose={onClose} />
      ))}
    </div>
  );
};

// Success checkmark animation component
export const SuccessCheckmark: React.FC<{ onComplete?: () => void }> = ({
  onComplete,
}) => {
  useEffect(() => {
    if (onComplete) {
      const timer = setTimeout(onComplete, 1500);
      return () => clearTimeout(timer);
    }
  }, [onComplete]);

  return (
    <div className="success-checkmark-container">
      <svg className="checkmark" viewBox="0 0 52 52">
        <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
        <path
          className="checkmark-check"
          fill="none"
          d="M14.1 27.2l7.1 7.2 16.7-16.8"
        />
      </svg>
    </div>
  );
};

// Highlight flash effect component
export const HighlightFlash: React.FC<{ children: React.ReactNode; flash: boolean }> = ({
  children,
  flash,
}) => {
  return <div className={`highlight-wrapper ${flash ? 'flash' : ''}`}>{children}</div>;
};

// Hook for managing notifications
export const useNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = (
    type: NotificationType,
    message: string,
    duration = 5000
  ) => {
    const id = `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setNotifications((prev) => [...prev, { id, type, message, duration }]);
    return id;
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const showSuccess = (message: string, duration?: number) =>
    addNotification('success', message, duration);

  const showError = (message: string, duration?: number) =>
    addNotification('error', message, duration);

  const showInfo = (message: string, duration?: number) =>
    addNotification('info', message, duration);

  const showWarning = (message: string, duration?: number) =>
    addNotification('warning', message, duration);

  return {
    notifications,
    removeNotification,
    showSuccess,
    showError,
    showInfo,
    showWarning,
  };
};

export default {
  ToastContainer,
  SuccessCheckmark,
  HighlightFlash,
  useNotifications,
};
