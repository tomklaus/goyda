/**
 * Chat System Integration - Message Types for Access Requests
 * 
 * This module defines message types and interfaces for handling
 * private gallery and rates access requests within the chat system.
 */

export type AccessRequestType = 'gallery' | 'rates';

export interface AccessRequestMessage {
  id: string;
  type: 'access_request';
  accessType: AccessRequestType;
  senderId: string;
  receiverId: string;
  timestamp: string;
  status: 'pending' | 'granted' | 'denied';
  message?: string;
}

export interface AccessResponseMessage {
  id: string;
  type: 'access_response';
  accessType: AccessRequestType;
  requestMessageId: string;
  senderId: string;
  receiverId: string;
  timestamp: string;
  approved: boolean;
  message?: string;
}

export interface ChatMessage {
  id: string;
  type: 'text' | 'image' | 'access_request' | 'access_response' | 'system';
  senderId: string;
  receiverId: string;
  content?: string;
  timestamp: string;
  read: boolean;
  accessRequest?: AccessRequestMessage;
  accessResponse?: AccessResponseMessage;
}

/**
 * Creates a private gallery access request message
 */
export function createGalleryAccessRequestMessage(
  senderId: string,
  receiverId: string,
  message?: string
): AccessRequestMessage {
  return {
    id: `access_req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type: 'access_request',
    accessType: 'gallery',
    senderId,
    receiverId,
    timestamp: new Date().toISOString(),
    status: 'pending',
    message: message || 'Запит на доступ до приватної галереї',
  };
}

/**
 * Creates a rates access request message
 */
export function createRatesAccessRequestMessage(
  senderId: string,
  receiverId: string,
  message?: string
): AccessRequestMessage {
  return {
    id: `access_req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type: 'access_request',
    accessType: 'rates',
    senderId,
    receiverId,
    timestamp: new Date().toISOString(),
    status: 'pending',
    message: message || 'Запит на доступ до тарифів',
  };
}

/**
 * Creates an access response message
 */
export function createAccessResponseMessage(
  requestMessage: AccessRequestMessage,
  approved: boolean,
  message?: string
): AccessResponseMessage {
  const responseMessage = approved
    ? `Доступ до ${requestMessage.accessType === 'gallery' ? 'приватної галереї' : 'тарифів'} надано`
    : `Доступ до ${requestMessage.accessType === 'gallery' ? 'приватної галереї' : 'тарифів'} відхилено`;

  return {
    id: `access_res_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type: 'access_response',
    accessType: requestMessage.accessType,
    requestMessageId: requestMessage.id,
    senderId: requestMessage.receiverId, // Owner responds
    receiverId: requestMessage.senderId, // To requester
    timestamp: new Date().toISOString(),
    approved,
    message: message || responseMessage,
  };
}

/**
 * Wraps an access request in a chat message
 */
export function wrapAccessRequestInChatMessage(
  accessRequest: AccessRequestMessage
): ChatMessage {
  return {
    id: `chat_${accessRequest.id}`,
    type: 'access_request',
    senderId: accessRequest.senderId,
    receiverId: accessRequest.receiverId,
    timestamp: accessRequest.timestamp,
    read: false,
    accessRequest,
  };
}

/**
 * Wraps an access response in a chat message
 */
export function wrapAccessResponseInChatMessage(
  accessResponse: AccessResponseMessage
): ChatMessage {
  return {
    id: `chat_${accessResponse.id}`,
    type: 'access_response',
    senderId: accessResponse.senderId,
    receiverId: accessResponse.receiverId,
    timestamp: accessResponse.timestamp,
    read: false,
    accessResponse,
  };
}

/**
 * Checks if a message is an access request
 */
export function isAccessRequestMessage(message: ChatMessage): message is ChatMessage & { accessRequest: AccessRequestMessage } {
  return message.type === 'access_request' && !!message.accessRequest;
}

/**
 * Checks if a message is an access response
 */
export function isAccessResponseMessage(message: ChatMessage): message is ChatMessage & { accessResponse: AccessResponseMessage } {
  return message.type === 'access_response' && !!message.accessResponse;
}

export default {
  createGalleryAccessRequestMessage,
  createRatesAccessRequestMessage,
  createAccessResponseMessage,
  wrapAccessRequestInChatMessage,
  wrapAccessResponseInChatMessage,
  isAccessRequestMessage,
  isAccessResponseMessage,
};
