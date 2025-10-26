import React, { useState } from 'react';
import { AccessRequestMessage, AccessResponseMessage } from '../../types/chatMessages';
import './AccessRequestChatMessage.css';

interface AccessRequestChatMessageProps {
  accessRequest: AccessRequestMessage;
  isOwner: boolean; // Is the current user the owner (receiver of request)?
  onApprove?: (requestId: string) => Promise<void>;
  onDeny?: (requestId: string) => Promise<void>;
}

const AccessRequestChatMessage: React.FC<AccessRequestChatMessageProps> = ({
  accessRequest,
  isOwner,
  onApprove,
  onDeny,
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [localStatus, setLocalStatus] = useState(accessRequest.status);

  const handleApprove = async () => {
    if (!onApprove || isProcessing) return;
    
    setIsProcessing(true);
    try {
      await onApprove(accessRequest.id);
      setLocalStatus('granted');
    } catch (error) {
      console.error('Failed to approve access:', error);
      alert('Помилка при наданні доступу');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDeny = async () => {
    if (!onDeny || isProcessing) return;
    
    setIsProcessing(true);
    try {
      await onDeny(accessRequest.id);
      setLocalStatus('denied');
    } catch (error) {
      console.error('Failed to deny access:', error);
      alert('Помилка при відхиленні доступу');
    } finally {
      setIsProcessing(false);
    }
  };

  const getAccessTypeText = () => {
    return accessRequest.accessType === 'gallery' ? 'приватної галереї' : 'тарифів';
  };

  const getIcon = () => {
    switch (accessRequest.accessType) {
      case 'gallery':
        return '🖼️';
      case 'rates':
        return '💰';
      default:
        return '📩';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('uk-UA', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={`access-request-chat-message ${isOwner ? 'received' : 'sent'}`}>
      <div className="request-header">
        <span className="request-icon">{getIcon()}</span>
        <div className="request-title">
          <strong>Запит на доступ</strong>
          <span className="request-type">до {getAccessTypeText()}</span>
        </div>
      </div>

      {accessRequest.message && (
        <p className="request-message">{accessRequest.message}</p>
      )}

      <div className="request-footer">
        <span className="request-timestamp">{formatDate(accessRequest.timestamp)}</span>
        
        {localStatus === 'pending' && isOwner && (
          <div className="request-actions">
            <button
              className="deny-button"
              onClick={handleDeny}
              disabled={isProcessing}
            >
              {isProcessing ? 'Обробка...' : 'Відхилити'}
            </button>
            <button
              className="approve-button"
              onClick={handleApprove}
              disabled={isProcessing}
            >
              {isProcessing ? 'Обробка...' : 'Надати доступ'}
            </button>
          </div>
        )}

        {localStatus === 'granted' && (
          <div className="request-status granted">
            <span className="status-icon">✓</span>
            <span>Доступ надано</span>
          </div>
        )}

        {localStatus === 'denied' && (
          <div className="request-status denied">
            <span className="status-icon">✕</span>
            <span>Доступ відхилено</span>
          </div>
        )}

        {localStatus === 'pending' && !isOwner && (
          <div className="request-status pending">
            <span className="status-icon">⏳</span>
            <span>Очікування відповіді...</span>
          </div>
        )}
      </div>
    </div>
  );
};

interface AccessResponseChatMessageProps {
  accessResponse: AccessResponseMessage;
  isOwner: boolean;
}

export const AccessResponseChatMessage: React.FC<AccessResponseChatMessageProps> = ({
  accessResponse,
  isOwner,
}) => {
  const getAccessTypeText = () => {
    return accessResponse.accessType === 'gallery' ? 'приватної галереї' : 'тарифів';
  };

  const getIcon = () => {
    return accessResponse.approved ? '✓' : '✕';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('uk-UA', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={`access-response-chat-message ${isOwner ? 'sent' : 'received'}`}>
      <div className={`response-content ${accessResponse.approved ? 'approved' : 'denied'}`}>
        <span className="response-icon">{getIcon()}</span>
        <div className="response-text">
          <strong>
            Доступ до {getAccessTypeText()} {accessResponse.approved ? 'надано' : 'відхилено'}
          </strong>
          {accessResponse.message && <p>{accessResponse.message}</p>}
        </div>
      </div>
      <span className="response-timestamp">{formatDate(accessResponse.timestamp)}</span>
    </div>
  );
};

export default AccessRequestChatMessage;
