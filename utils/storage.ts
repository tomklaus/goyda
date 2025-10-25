import { STORAGE_KEYS, ABANDONED_REGISTRATION_DAYS } from '../constants/registration';

/**
 * Save registration data to localStorage
 */
export const saveRegistrationData = (data: any): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.registrationData, JSON.stringify(data));
    localStorage.setItem(STORAGE_KEYS.registrationTimestamp, Date.now().toString());
  } catch (error) {
    console.error('Failed to save registration data:', error);
  }
};

/**
 * Load registration data from localStorage
 */
export const loadRegistrationData = (): any | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.registrationData);
    const timestamp = localStorage.getItem(STORAGE_KEYS.registrationTimestamp);

    if (!data || !timestamp) {
      return null;
    }

    // Check if data is not too old (7 days)
    const daysSinceLastSave = (Date.now() - parseInt(timestamp)) / (1000 * 60 * 60 * 24);

    if (daysSinceLastSave > ABANDONED_REGISTRATION_DAYS) {
      // Data is too old, clean it up
      clearRegistrationData();
      return null;
    }

    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to load registration data:', error);
    return null;
  }
};

/**
 * Clear registration data from localStorage
 */
export const clearRegistrationData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.registrationData);
    localStorage.removeItem(STORAGE_KEYS.registrationTimestamp);
  } catch (error) {
    console.error('Failed to clear registration data:', error);
  }
};

/**
 * Check if registration data exists and is valid
 */
export const hasValidRegistrationData = (): boolean => {
  const data = loadRegistrationData();
  return data !== null;
};

/**
 * Get days since last save
 */
export const getDaysSinceLastSave = (): number | null => {
  try {
    const timestamp = localStorage.getItem(STORAGE_KEYS.registrationTimestamp);
    if (!timestamp) {
      return null;
    }

    return (Date.now() - parseInt(timestamp)) / (1000 * 60 * 60 * 24);
  } catch (error) {
    console.error('Failed to get days since last save:', error);
    return null;
  }
};

/**
 * Save current user to localStorage
 */
export const saveCurrentUser = (user: any): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
  } catch (error) {
    console.error('Failed to save current user:', error);
  }
};

/**
 * Load current user from localStorage
 */
export const loadCurrentUser = (): any | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.currentUser);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to load current user:', error);
    return null;
  }
};

/**
 * Clear current user from localStorage
 */
export const clearCurrentUser = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.currentUser);
  } catch (error) {
    console.error('Failed to clear current user:', error);
  }
};

/**
 * Set login status
 */
export const setLoginStatus = (isLoggedIn: boolean): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.isLoggedIn, String(isLoggedIn));
  } catch (error) {
    console.error('Failed to set login status:', error);
  }
};

/**
 * Get login status
 */
export const getLoginStatus = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_KEYS.isLoggedIn) === 'true';
  } catch (error) {
    console.error('Failed to get login status:', error);
    return false;
  }
};

/**
 * Clear all app data from localStorage
 */
export const clearAllData = (): void => {
  try {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  } catch (error) {
    console.error('Failed to clear all data:', error);
  }
};

/**
 * Check and cleanup abandoned registrations on app startup
 */
export const cleanupAbandonedRegistrations = (): void => {
  const daysSinceLastSave = getDaysSinceLastSave();

  if (daysSinceLastSave !== null && daysSinceLastSave > ABANDONED_REGISTRATION_DAYS) {
    console.log(`Cleaning up abandoned registration data (${Math.round(daysSinceLastSave)} days old)`);
    clearRegistrationData();
  }
};
