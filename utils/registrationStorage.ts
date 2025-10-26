/**
 * Enhanced Registration Storage Utilities
 * Handles 7-page registration flow with page tracking and auto-save
 */

import { STORAGE_KEYS, ABANDONED_REGISTRATION_DAYS } from '../constants/extendedRegistration';

export interface RegistrationData {
  // Page tracking
  currentPage?: number;
  
  // Page 1: Basic Information
  name?: string;
  birthDate?: string;
  email?: string;
  city?: string;
  actualLocation?: string;
  height?: number;
  weight?: number;
  penisSize?: number;
  role?: string;
  goals?: string[];
  
  // Page 2: Service Type
  commercialServiceType?: 'open' | 'non-commercial' | 'commercial-only';
  
  // Page 2a: Commercial Settings (conditional)
  commercialSettings?: {
    formats?: string[];
    role?: string;
    locationFormats?: string[];
    geography?: string[];
    availabilitySchedule?: string[];
    minNoticeHours?: number;
    minDurationMinutes?: number;
    customDuration?: string;
    conditions?: string[];
    protection?: string[];
    stiTestDate?: string;
    photoConsent?: string;
    boundaries?: string;
    comfortRequirements?: string;
    rate1hr?: number;
    rate2hr?: number;
    rateNight?: number;
    outcallFee?: number;
    cancellationFee?: number;
    paymentMethods?: string[];
    transportCosts?: string;
  };
  
  // Page 3: Photos
  publicPhotos?: any[]; // PhotoObject[]
  privatePhotos?: any[]; // PhotoObject[]
  
  // Page 4: Optional Profile Fields
  about?: string;
  lookingFor?: string;
  bodyType?: string;
  relationshipStatus?: string;
  interests?: string[];
  hivStatus?: string;
  alcohol?: string;
  smoking?: string;
  languages?: string[];
  customLanguage?: string;
  
  // Page 5: Social Contacts
  socials?: {
    instagram?: string;
    spotify?: string;
    tiktok?: string;
    telegram?: string;
    twitter?: string;
    email?: string;
    phone?: string;
  };
  
  // Page 6: Sexual Profile
  sexualProfile?: {
    experienceLevel?: string;
    condomPreference?: string;
    circumcision?: string;
    favoritePositions?: string[];
    frequencyPreference?: string;
    groupSexPreference?: string;
    substanceAttitude?: string;
    favoriteActivities?: string[];
    toysAccessories?: string[];
    locationPreferences?: string[];
    aftercarePreferences?: string[];
    fetishes?: string[];
    bdsmRoles?: string[];
  };
  
  // Metadata
  lastSaved?: number;
  version?: string;
}

/**
 * Save registration data with current page
 */
export function saveRegistrationData(data: RegistrationData): void {
  try {
    const dataToSave: RegistrationData = {
      ...data,
      lastSaved: Date.now(),
      version: '2.0', // Version tracking for migrations
    };
    
    localStorage.setItem(STORAGE_KEYS.registrationData, JSON.stringify(dataToSave));
    localStorage.setItem(STORAGE_KEYS.registrationTimestamp, Date.now().toString());
    
    // Save current page separately for quick access
    if (data.currentPage) {
      localStorage.setItem(STORAGE_KEYS.currentPage, data.currentPage.toString());
    }
  } catch (error) {
    console.error('Failed to save registration data:', error);
  }
}

/**
 * Load registration data from localStorage
 * Returns null if data is too old (30 days)
 */
export function loadRegistrationData(): RegistrationData | null {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.registrationData);
    const timestamp = localStorage.getItem(STORAGE_KEYS.registrationTimestamp);

    if (!data || !timestamp) {
      return null;
    }

    // Check if data is not too old (30 days)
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
}

/**
 * Get current registration page
 */
export function getCurrentPage(): number {
  try {
    const page = localStorage.getItem(STORAGE_KEYS.currentPage);
    return page ? parseInt(page) : 1;
  } catch (error) {
    console.error('Failed to get current page:', error);
    return 1;
  }
}

/**
 * Set current registration page
 */
export function setCurrentPage(page: number): void {
  try {
    localStorage.setItem(STORAGE_KEYS.currentPage, page.toString());
  } catch (error) {
    console.error('Failed to set current page:', error);
  }
}

/**
 * Clear registration data
 */
export function clearRegistrationData(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.registrationData);
    localStorage.removeItem(STORAGE_KEYS.registrationTimestamp);
    localStorage.removeItem(STORAGE_KEYS.currentPage);
  } catch (error) {
    console.error('Failed to clear registration data:', error);
  }
}

/**
 * Check if registration data exists and is valid
 */
export function hasValidRegistrationData(): boolean {
  const data = loadRegistrationData();
  return data !== null;
}

/**
 * Get days since last save
 */
export function getDaysSinceLastSave(): number | null {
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
}

/**
 * Update specific field in registration data
 */
export function updateRegistrationField<K extends keyof RegistrationData>(
  field: K,
  value: RegistrationData[K]
): void {
  const currentData = loadRegistrationData() || {};
  saveRegistrationData({
    ...currentData,
    [field]: value,
  });
}

/**
 * Merge new data with existing registration data
 */
export function mergeRegistrationData(newData: Partial<RegistrationData>): void {
  const currentData = loadRegistrationData() || {};
  saveRegistrationData({
    ...currentData,
    ...newData,
  });
}

/**
 * Check and cleanup abandoned registrations (30 days)
 */
export function cleanupAbandonedRegistrations(): void {
  const daysSinceLastSave = getDaysSinceLastSave();

  if (daysSinceLastSave !== null && daysSinceLastSave > ABANDONED_REGISTRATION_DAYS) {
    console.log(`Cleaning up abandoned registration data (${Math.round(daysSinceLastSave)} days old)`);
    clearRegistrationData();
  }
}

/**
 * Save edit mode data (for profile editing)
 */
export function saveEditModeData(data: any): void {
  try {
    localStorage.setItem(STORAGE_KEYS.editModeData, JSON.stringify({
      data,
      timestamp: Date.now(),
    }));
  } catch (error) {
    console.error('Failed to save edit mode data:', error);
  }
}

/**
 * Load edit mode data
 */
export function loadEditModeData(): any | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.editModeData);
    if (!stored) return null;
    
    const { data, timestamp } = JSON.parse(stored);
    
    // Clear if older than 24 hours
    const hoursSinceEdit = (Date.now() - timestamp) / (1000 * 60 * 60);
    if (hoursSinceEdit > 24) {
      clearEditModeData();
      return null;
    }
    
    return data;
  } catch (error) {
    console.error('Failed to load edit mode data:', error);
    return null;
  }
}

/**
 * Clear edit mode data
 */
export function clearEditModeData(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.editModeData);
  } catch (error) {
    console.error('Failed to clear edit mode data:', error);
  }
}

/**
 * Get registration progress percentage
 * Based on filled required fields
 */
export function getRegistrationProgress(data: RegistrationData): number {
  const requiredFields = [
    'name',
    'birthDate',
    'email',
    'city',
    'height',
    'weight',
    'penisSize',
    'role',
    'goals',
    'commercialServiceType',
    'publicPhotos',
  ];
  
  let filledCount = 0;
  requiredFields.forEach(field => {
    const value = data[field as keyof RegistrationData];
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value) && value.length > 0) filledCount++;
      else if (!Array.isArray(value)) filledCount++;
    }
  });
  
  return Math.round((filledCount / requiredFields.length) * 100);
}

/**
 * Validate page completion
 * Returns true if all required fields for a page are filled
 */
export function isPageComplete(page: number, data: RegistrationData): boolean {
  switch (page) {
    case 1:
      return !!(
        data.name &&
        data.birthDate &&
        data.email &&
        data.city &&
        data.height &&
        data.weight &&
        data.penisSize &&
        data.role &&
        data.goals &&
        data.goals.length > 0
      );
    
    case 2:
      return !!data.commercialServiceType;
    
    case 3:
      return !!(data.publicPhotos && data.publicPhotos.length >= 1);
    
    case 4:
    case 5:
    case 6:
      // Optional pages - always complete
      return true;
    
    case 7:
      // Review page - check if all previous pages are complete
      return (
        isPageComplete(1, data) &&
        isPageComplete(2, data) &&
        isPageComplete(3, data)
      );
    
    default:
      return false;
  }
}

/**
 * Auto-save hook setup
 * Call this to set up auto-save interval (30 seconds)
 */
export function setupAutoSave(getData: () => RegistrationData): () => void {
  const interval = setInterval(() => {
    const data = getData();
    if (data && Object.keys(data).length > 0) {
      saveRegistrationData(data);
      console.log('Auto-saved registration data');
    }
  }, 30000); // 30 seconds

  // Return cleanup function
  return () => clearInterval(interval);
}
