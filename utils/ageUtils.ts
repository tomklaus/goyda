/**
 * Age Calculation and Display Utilities
 * Implements age range system and age-based filtering
 */

import { AGE_RANGES } from '../constants/extendedRegistration';

/**
 * Calculate age from birth date
 */
export function calculateAge(birthDate: string): number {
  const birth = new Date(birthDate);
  const today = new Date();
  
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
}

/**
 * Validate if user is 18 or older
 */
export function isAdult(birthDate: string): boolean {
  return calculateAge(birthDate) >= 18;
}

/**
 * Get age range label for a given age
 * Uses predefined ranges from constants
 */
export function getAgeRangeLabel(age: number): string {
  const range = AGE_RANGES.find(r => age >= r.min && age <= r.max);
  return range ? range.label : '50+';
}

/**
 * Get age range object for a given age
 */
export function getAgeRange(age: number): { min: number; max: number; label: string } {
  const range = AGE_RANGES.find(r => age >= r.min && age <= r.max);
  return range || { min: 50, max: 999, label: '50+' };
}

/**
 * Get display age based on user preference
 * @param age - Actual age
 * @param displayMode - 'exact' or 'range'
 * @returns String to display (e.g., "25" or "21-26")
 */
export function getDisplayAge(age: number, displayMode: 'exact' | 'range' = 'exact'): string {
  if (displayMode === 'exact') {
    return age.toString();
  }
  return getAgeRangeLabel(age);
}

/**
 * Check if an age range overlaps with a search filter range
 * Used for search filtering - includes users if ANY part of their range overlaps
 * 
 * Example: Search for 18-33
 * - User aged 22 (range 21-26): ✓ Included
 * - User aged 35 (range 31-35): ✓ Included (overlaps even though max is 35)
 * - User aged 36 (range 35-39): ✗ Excluded
 */
export function doesAgeRangeOverlap(
  userAge: number,
  searchMin: number,
  searchMax: number
): boolean {
  const userRange = getAgeRange(userAge);
  
  // Check if ranges overlap
  // Overlap occurs if: userRange.min <= searchMax AND userRange.max >= searchMin
  return userRange.min <= searchMax && userRange.max >= searchMin;
}

/**
 * Filter users by age range (for search functionality)
 * @param users - Array of users with age or birthDate
 * @param minAge - Minimum age in filter
 * @param maxAge - Maximum age in filter
 * @returns Filtered users
 */
export function filterUsersByAge<T extends { age?: number; birthDate?: string }>(
  users: T[],
  minAge: number,
  maxAge: number
): T[] {
  return users.filter(user => {
    const userAge = user.age || (user.birthDate ? calculateAge(user.birthDate) : 0);
    return doesAgeRangeOverlap(userAge, minAge, maxAge);
  });
}

/**
 * Parse age range label back to min/max values
 * @param label - Age range label (e.g., "21-26")
 * @returns { min, max } or null if invalid
 */
export function parseAgeRangeLabel(label: string): { min: number; max: number } | null {
  const range = AGE_RANGES.find(r => r.label === label);
  if (range) {
    return { min: range.min, max: range.max };
  }
  return null;
}

/**
 * Get all age range options for dropdown/selection
 */
export function getAllAgeRangeOptions(): Array<{ value: string; label: string }> {
  return AGE_RANGES.map(range => ({
    value: range.label,
    label: range.label,
  }));
}

/**
 * Validate birth date (must be valid date and user must be 18+)
 */
export function validateBirthDate(birthDate: string): { valid: boolean; error?: string } {
  const date = new Date(birthDate);
  
  // Check if valid date
  if (isNaN(date.getTime())) {
    return { valid: false, error: 'Невалідна дата' };
  }
  
  // Check if in the past
  if (date > new Date()) {
    return { valid: false, error: 'Дата не може бути в майбутньому' };
  }
  
  // Check if 18+
  if (!isAdult(birthDate)) {
    return { valid: false, error: 'Вам повинно бути мінімум 18 років' };
  }
  
  // Check if reasonable (not more than 100 years old)
  if (calculateAge(birthDate) > 100) {
    return { valid: false, error: 'Невалідний вік' };
  }
  
  return { valid: true };
}
