/**
 * Session Management Utility
 * Handles user session state and persistence
 */

import { User } from '../types';

const SESSION_KEYS = {
  currentUserId: 'goyda_current_user_id',
  isLoggedIn: 'goyda_is_logged_in',
} as const;

/**
 * Save the current user's ID to session storage
 */
export const saveUserSession = (userId: string): void => {
  try {
    localStorage.setItem(SESSION_KEYS.currentUserId, userId);
    localStorage.setItem(SESSION_KEYS.isLoggedIn, 'true');
  } catch (error) {
    console.error('Failed to save user session:', error);
  }
};

/**
 * Get the current user's ID from session storage
 */
export const getCurrentUserId = (): string | null => {
  try {
    return localStorage.getItem(SESSION_KEYS.currentUserId);
  } catch (error) {
    console.error('Failed to get current user ID:', error);
    return null;
  }
};

/**
 * Check if user is logged in
 */
export const isUserLoggedIn = (): boolean => {
  try {
    const isLoggedIn = localStorage.getItem(SESSION_KEYS.isLoggedIn);
    const userId = localStorage.getItem(SESSION_KEYS.currentUserId);
    return isLoggedIn === 'true' && userId !== null;
  } catch (error) {
    console.error('Failed to check login status:', error);
    return false;
  }
};

/**
 * Clear user session (logout)
 */
export const clearUserSession = (): void => {
  try {
    localStorage.removeItem(SESSION_KEYS.currentUserId);
    localStorage.removeItem(SESSION_KEYS.isLoggedIn);
  } catch (error) {
    console.error('Failed to clear user session:', error);
  }
};

/**
 * Update session when user data changes
 */
export const updateUserSession = (user: User): void => {
  try {
    if (user.userId) {
      saveUserSession(user.userId);
    }
  } catch (error) {
    console.error('Failed to update user session:', error);
  }
};
