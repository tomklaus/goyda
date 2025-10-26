/**
 * Notification Service for Access Requests
 * Handles WebSocket connections and PWA notifications for real-time updates
 */

import { AccessRequestMessage, AccessResponseMessage } from '../types/chatMessages';

export type NotificationEventType = 
  | 'access_request_received'
  | 'access_request_approved'
  | 'access_request_denied';

export interface NotificationPayload {
  type: NotificationEventType;
  userId: string;
  data: AccessRequestMessage | AccessResponseMessage;
}

class NotificationService {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 3000;
  private listeners: Map<string, Set<(payload: NotificationPayload) => void>> = new Map();

  /**
   * Initialize WebSocket connection
   */
  connect(userId: string, wsUrl: string = 'ws://localhost:3001'): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      console.log('WebSocket already connected');
      return;
    }

    try {
      this.ws = new WebSocket(`${wsUrl}?userId=${userId}`);

      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.reconnectAttempts = 0;
        
        // Send authentication
        this.send({
          type: 'auth',
          userId,
        });
      };

      this.ws.onmessage = (event) => {
        try {
          const payload: NotificationPayload = JSON.parse(event.data);
          this.handleNotification(payload);
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error);
      };

      this.ws.onclose = () => {
        console.log('WebSocket disconnected');
        this.attemptReconnect(userId, wsUrl);
      };
    } catch (error) {
      console.error('Failed to connect WebSocket:', error);
      this.attemptReconnect(userId, wsUrl);
    }
  }

  /**
   * Disconnect WebSocket
   */
  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.reconnectAttempts = 0;
  }

  /**
   * Attempt to reconnect with exponential backoff
   */
  private attemptReconnect(userId: string, wsUrl: string): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('Max reconnection attempts reached');
      return;
    }

    this.reconnectAttempts++;
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);

    console.log(`Attempting to reconnect in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`);

    setTimeout(() => {
      this.connect(userId, wsUrl);
    }, delay);
  }

  /**
   * Send message through WebSocket
   */
  private send(data: any): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    } else {
      console.warn('WebSocket not connected, cannot send message');
    }
  }

  /**
   * Handle incoming notification
   */
  private handleNotification(payload: NotificationPayload): void {
    // Trigger listeners
    const listeners = this.listeners.get(payload.type);
    if (listeners) {
      listeners.forEach((callback) => callback(payload));
    }

    // Show PWA notification
    this.showPWANotification(payload);
  }

  /**
   * Subscribe to notification events
   */
  on(event: NotificationEventType, callback: (payload: NotificationPayload) => void): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);

    // Return unsubscribe function
    return () => {
      const listeners = this.listeners.get(event);
      if (listeners) {
        listeners.delete(callback);
      }
    };
  }

  /**
   * Request notification permission
   */
  async requestPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      console.warn('This browser does not support notifications');
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }

    return false;
  }

  /**
   * Show PWA notification
   */
  private async showPWANotification(payload: NotificationPayload): Promise<void> {
    if (!('Notification' in window) || Notification.permission !== 'granted') {
      return;
    }

    const options = this.getNotificationOptions(payload);

    try {
      // Use service worker for persistent notifications if available
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        const registration = await navigator.serviceWorker.ready;
        await registration.showNotification(options.title, options);
      } else {
        // Fallback to regular notification
        new Notification(options.title, options);
      }
    } catch (error) {
      console.error('Failed to show notification:', error);
    }
  }

  /**
   * Get notification options based on payload type
   */
  private getNotificationOptions(payload: NotificationPayload): NotificationOptions & { title: string } {
    switch (payload.type) {
      case 'access_request_received': {
        const request = payload.data as AccessRequestMessage;
        const accessType = request.accessType === 'gallery' ? 'приватної галереї' : 'тарифів';
        return {
          title: 'Новий запит на доступ',
          body: `Користувач запитує доступ до ${accessType}`,
          icon: '/icons/icon-192x192.png',
          badge: '/icons/badge-72x72.png',
          tag: `access-request-${request.id}`,
          requireInteraction: true,
          actions: [
            { action: 'approve', title: 'Надати доступ' },
            { action: 'deny', title: 'Відхилити' },
          ],
        };
      }

      case 'access_request_approved': {
        const response = payload.data as AccessResponseMessage;
        const accessType = response.accessType === 'gallery' ? 'приватної галереї' : 'тарифів';
        return {
          title: 'Доступ надано',
          body: `Вам надано доступ до ${accessType}`,
          icon: '/icons/icon-192x192.png',
          badge: '/icons/badge-72x72.png',
          tag: `access-approved-${response.id}`,
        };
      }

      case 'access_request_denied': {
        const response = payload.data as AccessResponseMessage;
        const accessType = response.accessType === 'gallery' ? 'приватної галереї' : 'тарифів';
        return {
          title: 'Доступ відхилено',
          body: `Доступ до ${accessType} відхилено`,
          icon: '/icons/icon-192x192.png',
          badge: '/icons/badge-72x72.png',
          tag: `access-denied-${response.id}`,
        };
      }

      default:
        return {
          title: 'Нове повідомлення',
          body: 'У вас є нове повідомлення',
          icon: '/icons/icon-192x192.png',
        };
    }
  }
}

// Export singleton instance
export const notificationService = new NotificationService();

export default notificationService;
