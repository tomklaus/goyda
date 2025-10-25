// Generate a unique user ID with 10 random Latin letters

/**
 * Generates a random user ID consisting of 10 random Latin letters (uppercase and lowercase)
 * @returns A string of 10 random letters
 */
export const generateUserId = (): string => {
  const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let userId = '';
  
  for (let i = 0; i < 10; i++) {
    const randomIndex = Math.floor(Math.random() * letters.length);
    userId += letters[randomIndex];
  }
  
  return userId;
};

/**
 * Checks if a user ID is unique by checking against existing user IDs
 * @param userId The user ID to check
 * @param existingIds Array of existing user IDs
 * @returns true if unique, false otherwise
 */
export const isUserIdUnique = (userId: string, existingIds: string[]): boolean => {
  return !existingIds.includes(userId);
};

/**
 * Generates a unique user ID that doesn't exist in the provided list
 * @param existingIds Array of existing user IDs
 * @param maxAttempts Maximum number of attempts before throwing error (default: 100)
 * @returns A unique user ID
 */
export const generateUniqueUserId = (existingIds: string[], maxAttempts: number = 100): string => {
  let attempts = 0;
  
  while (attempts < maxAttempts) {
    const userId = generateUserId();
    if (isUserIdUnique(userId, existingIds)) {
      return userId;
    }
    attempts++;
  }
  
  throw new Error('Failed to generate unique user ID after maximum attempts');
};
