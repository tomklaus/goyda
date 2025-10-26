import React from 'react';
import './ErrorStates.css';

// Input error component with shake animation
export const InputError: React.FC<{
  error: string;
  show: boolean;
}> = ({ error, show }) => {
  if (!show || !error) return null;

  return (
    <div className="input-error shake">
      <span className="error-icon">⚠</span>
      <span className="error-text">{error}</span>
    </div>
  );
};

// Input wrapper with error state
export const InputWithError: React.FC<{
  label?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}> = ({ label, error, required, children }) => {
  return (
    <div className="input-wrapper">
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="required-mark">*</span>}
        </label>
      )}
      <div className={`input-container ${error ? 'has-error' : ''}`}>
        {children}
      </div>
      {error && <InputError error={error} show={!!error} />}
    </div>
  );
};

// Form field with error border
export const FormField: React.FC<{
  label?: string;
  error?: string;
  required?: boolean;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  maxLength?: number;
}> = ({
  label,
  error,
  required,
  type = 'text',
  value,
  onChange,
  placeholder,
  maxLength,
}) => {
  return (
    <InputWithError label={label} error={error} required={required}>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`form-input ${error ? 'error-border' : ''}`}
      />
    </InputWithError>
  );
};

// Textarea with error
export const TextareaField: React.FC<{
  label?: string;
  error?: string;
  required?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  maxLength?: number;
  rows?: number;
}> = ({
  label,
  error,
  required,
  value,
  onChange,
  placeholder,
  maxLength,
  rows = 4,
}) => {
  return (
    <InputWithError label={label} error={error} required={required}>
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={rows}
        className={`form-textarea ${error ? 'error-border' : ''}`}
      />
    </InputWithError>
  );
};

// Error banner for form-level errors
export const ErrorBanner: React.FC<{
  message: string;
  onDismiss?: () => void;
}> = ({ message, onDismiss }) => {
  return (
    <div className="error-banner shake">
      <div className="error-banner-content">
        <span className="error-banner-icon">✕</span>
        <span className="error-banner-message">{message}</span>
      </div>
      {onDismiss && (
        <button
          className="error-banner-close"
          onClick={onDismiss}
          aria-label="Закрити"
        >
          ✕
        </button>
      )}
    </div>
  );
};

// Empty state component
export const EmptyState: React.FC<{
  icon?: string;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}> = ({ icon = '📭', title, description, action }) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon}</div>
      <h3 className="empty-state-title">{title}</h3>
      {description && <p className="empty-state-description">{description}</p>}
      {action && (
        <button className="empty-state-action" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
};

// Error page component
export const ErrorPage: React.FC<{
  code?: string;
  title: string;
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}> = ({ code = '404', title, message, action }) => {
  return (
    <div className="error-page">
      <div className="error-page-content">
        <h1 className="error-page-code">{code}</h1>
        <h2 className="error-page-title">{title}</h2>
        <p className="error-page-message">{message}</p>
        {action && (
          <button className="error-page-action" onClick={action.onClick}>
            {action.label}
          </button>
        )}
      </div>
    </div>
  );
};

// Network error component
export const NetworkError: React.FC<{
  onRetry: () => void;
}> = ({ onRetry }) => {
  return (
    <div className="network-error shake">
      <span className="network-error-icon">📡</span>
      <p className="network-error-message">
        Відсутнє з'єднання з мережею
      </p>
      <button className="network-error-retry" onClick={onRetry}>
        Спробувати знову
      </button>
    </div>
  );
};

export default {
  InputError,
  InputWithError,
  FormField,
  TextareaField,
  ErrorBanner,
  EmptyState,
  ErrorPage,
  NetworkError,
};
