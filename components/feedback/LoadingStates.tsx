import React from 'react';
import './LoadingStates.css';

// Spinner component
export const Spinner: React.FC<{ size?: 'small' | 'medium' | 'large'; message?: string }> = ({
  size = 'medium',
  message,
}) => {
  return (
    <div className={`spinner-container ${size}`}>
      <div className="spinner" />
      {message && <p className="spinner-message">{message}</p>}
    </div>
  );
};

// Progress bar component
export const ProgressBar: React.FC<{
  progress: number;
  message?: string;
  showPercentage?: boolean;
}> = ({ progress, message, showPercentage = true }) => {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="progress-container">
      {message && <p className="progress-message">{message}</p>}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${clampedProgress}%` }}
          role="progressbar"
          aria-valuenow={clampedProgress}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
      {showPercentage && <span className="progress-percentage">{Math.round(clampedProgress)}%</span>}
    </div>
  );
};

// Skeleton screen component for profile loading
export const ProfileSkeleton: React.FC = () => {
  return (
    <div className="skeleton-container">
      {/* Header skeleton */}
      <div className="skeleton-header">
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-subtitle" />
      </div>

      {/* Photo grid skeleton */}
      <div className="skeleton-photo-grid">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="skeleton skeleton-photo" />
        ))}
      </div>

      {/* Content sections skeleton */}
      <div className="skeleton-sections">
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton-section">
            <div className="skeleton skeleton-section-title" />
            <div className="skeleton skeleton-text-line" />
            <div className="skeleton skeleton-text-line" style={{ width: '80%' }} />
          </div>
        ))}
      </div>
    </div>
  );
};

// Skeleton for list items (e.g., users list)
export const ListSkeleton: React.FC<{ count?: number }> = ({ count = 5 }) => {
  return (
    <div className="skeleton-list">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-list-item">
          <div className="skeleton skeleton-avatar" />
          <div className="skeleton-list-content">
            <div className="skeleton skeleton-list-title" />
            <div className="skeleton skeleton-list-subtitle" />
          </div>
        </div>
      ))}
    </div>
  );
};

// Inline loading indicator
export const InlineLoader: React.FC<{ message: string }> = ({ message }) => {
  return (
    <div className="inline-loader">
      <div className="inline-spinner" />
      <span>{message}</span>
    </div>
  );
};

// Full page loading overlay
export const LoadingOverlay: React.FC<{ message?: string }> = ({
  message = 'Завантаження...',
}) => {
  return (
    <div className="loading-overlay">
      <div className="loading-overlay-content">
        <Spinner size="large" />
        <p className="loading-overlay-message">{message}</p>
      </div>
    </div>
  );
};

// Button loading state
export const LoadingButton: React.FC<{
  loading: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}> = ({ loading, children, onClick, disabled, className = '', type = 'button' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading || disabled}
      className={`loading-button ${className} ${loading ? 'loading' : ''}`}
    >
      {loading ? (
        <>
          <span className="button-spinner" />
          <span className="button-text">Завантаження...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default {
  Spinner,
  ProgressBar,
  ProfileSkeleton,
  ListSkeleton,
  InlineLoader,
  LoadingOverlay,
  LoadingButton,
};
