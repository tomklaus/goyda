import React, { useState, useEffect } from 'react';
import { PrivateGalleryAccessRequest } from '../../types';
import './AccessRequestStatus.css';

interface AccessRequestStatusProps {
  accessRequest: PrivateGalleryAccessRequest;
  onRetry?: () => void;
  type: 'gallery' | 'rates';
}

const AccessRequestStatus: React.FC<AccessRequestStatusProps> = ({
  accessRequest,
  onRetry,
  type,
}) => {
  const [daysRemaining, setDaysRemaining] = useState(0);
  const [canRetry, setCanRetry] = useState(false);

  useEffect(() => {
    const calculateDaysRemaining = () => {
      const requestDate = new Date(accessRequest.requestedAt);
      const now = new Date();
      const daysSinceRequest = Math.floor(
        (now.getTime() - requestDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      const remaining = 15 - daysSinceRequest;
      
      setDaysRemaining(Math.max(0, remaining));
      setCanRetry(daysSinceRequest >= 15);
    };

    calculateDaysRemaining();
    
    // Update every hour
    const interval = setInterval(calculateDaysRemaining, 1000 * 60 * 60);
    
    return () => clearInterval(interval);
  }, [accessRequest.requestedAt]);

  const getStatusIcon = () => {
    switch (accessRequest.status) {
      case 'pending':
        return '⏳';
      case 'granted':
        return '✓';
      case 'denied':
        return '✕';
      default:
        return '❓';
    }
  };

  const getStatusText = () => {
    const typeText = type === 'gallery' ? 'приватної галереї' : 'тарифів';
    
    switch (accessRequest.status) {
      case 'pending':
        return `Запит на доступ до ${typeText} надіслано`;
      case 'granted':
        return `Доступ до ${typeText} надано`;
      case 'denied':
        return `Доступ до ${typeText} відхилено`;
      default:
        return 'Невідомий статус';
    }
  };

  const getStatusClass = () => {
    return `access-status-${accessRequest.status}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uk-UA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className={`access-request-status ${getStatusClass()}`}>
      <div className="status-header">
        <span className="status-icon">{getStatusIcon()}</span>
        <div className="status-content">
          <p className="status-text">{getStatusText()}</p>
          <p className="status-date">
            Відправлено: {formatDate(accessRequest.requestedAt)}
          </p>
        </div>
      </div>

      {accessRequest.status === 'pending' && (
        <div className="status-details">
          {!canRetry ? (
            <>
              <div className="days-counter">
                <div className="counter-circle">
                  <span className="counter-number">{daysRemaining}</span>
                  <span className="counter-label">
                    {daysRemaining === 1 ? 'день' : daysRemaining < 5 ? 'дні' : 'днів'}
                  </span>
                </div>
                <p className="counter-text">
                  до можливості повторного запиту
                </p>
              </div>
              <div className="progress-ring">
                <svg width="120" height="120">
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="#e0e0e0"
                    strokeWidth="4"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="var(--primary, #007bff)"
                    strokeWidth="4"
                    strokeDasharray={`${2 * Math.PI * 54}`}
                    strokeDashoffset={`${2 * Math.PI * 54 * (daysRemaining / 15)}`}
                    transform="rotate(-90 60 60)"
                    style={{ transition: 'stroke-dashoffset 0.5s' }}
                  />
                </svg>
              </div>
              <p className="status-info">
                Очікування відповіді від користувача. Ви зможете надіслати повторний запит через {daysRemaining} {daysRemaining === 1 ? 'день' : daysRemaining < 5 ? 'дні' : 'днів'}.
              </p>
            </>
          ) : (
            <div className="retry-available">
              <p className="retry-message">
                Минуло 15 днів з моменту запиту. Ви можете надіслати повторний запит.
              </p>
              {onRetry && (
                <button className="retry-button" onClick={onRetry}>
                  Надіслати повторний запит
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {accessRequest.status === 'granted' && accessRequest.respondedAt && (
        <div className="status-details">
          <p className="status-info success">
            Доступ надано {formatDate(accessRequest.respondedAt)}
          </p>
        </div>
      )}

      {accessRequest.status === 'denied' && (
        <div className="status-details">
          {accessRequest.respondedAt && (
            <p className="status-info error">
              Запит відхилено {formatDate(accessRequest.respondedAt)}
            </p>
          )}
          {canRetry && onRetry && (
            <div className="retry-available">
              <p className="retry-message">
                Ви можете надіслати повторний запит після 15 днів очікування.
              </p>
              <button className="retry-button" onClick={onRetry}>
                Надіслати повторний запит
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AccessRequestStatus;
