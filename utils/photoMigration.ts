/**
 * Photo Migration Utility
 * Migrates existing users' photos to the new public/private gallery system
 */

import type { User, PhotoObject } from '../types';

/**
 * Migrates a user's existing photos to the public gallery
 * This should be run once for each existing user during system upgrade
 * 
 * @param user - The user object with existing photos
 * @returns Updated user object with migrated photos
 */
export function migrateUserPhotos(user: User): User {
  // If photos are already migrated (publicPhotos exists and is populated), skip
  if (user.publicPhotos && user.publicPhotos.length > 0) {
    console.log(`User ${user.userId} photos already migrated`);
    return user;
  }

  // Parse existing photos if they're in string format
  let existingPhotos: string[] | PhotoObject[] = [];
  
  if (typeof user.photos === 'string') {
    try {
      existingPhotos = JSON.parse(user.photos);
    } catch (error) {
      console.error(`Failed to parse photos for user ${user.userId}:`, error);
      existingPhotos = [];
    }
  } else {
    existingPhotos = user.photos || [];
  }

  // Convert to PhotoObject array if they're just URLs
  const publicPhotos: PhotoObject[] = existingPhotos.map((photo, index) => {
    // If already a PhotoObject, keep it
    if (typeof photo === 'object' && 'url' in photo && 'nsfwTags' in photo) {
      return {
        ...photo,
        gallery: 'public' as const
      };
    }

    // If it's a URL string, create PhotoObject with default values
    return {
      url: typeof photo === 'string' ? photo : '',
      nsfwTags: {
        neutral: 1.0,
        sexy: 0,
        porn: 0,
        hentai: 0,
        drawing: 0
      },
      uploadedAt: new Date().toISOString(),
      gallery: 'public' as const
    };
  }).filter(photo => photo.url); // Remove any invalid entries

  // Initialize private photos and access as empty
  const privatePhotos: PhotoObject[] = [];
  const privateGalleryAccess = {};

  return {
    ...user,
    publicPhotos,
    privatePhotos,
    privateGalleryAccess,
    // Keep original photos field for backward compatibility
    photos: user.photos
  };
}

/**
 * Batch migrate all users in a database
 * This function should be called once during system upgrade
 * 
 * @param users - Array of all users to migrate
 * @param onProgress - Optional callback for progress updates
 * @returns Array of migrated users
 */
export function batchMigratePhotos(
  users: User[],
  onProgress?: (current: number, total: number, userId: string) => void
): User[] {
  const migratedUsers: User[] = [];
  let migrated = 0;
  let skipped = 0;

  for (let i = 0; i < users.length; i++) {
    const user = users[i];
    const updatedUser = migrateUserPhotos(user);
    
    // Check if migration actually happened
    if (updatedUser.publicPhotos && updatedUser.publicPhotos.length > 0) {
      migrated++;
    } else {
      skipped++;
    }
    
    migratedUsers.push(updatedUser);
    
    if (onProgress) {
      onProgress(i + 1, users.length, user.userId);
    }
  }

  console.log(`Migration complete: ${migrated} users migrated, ${skipped} users skipped`);
  return migratedUsers;
}

/**
 * Validates that a user's photos are properly migrated
 * 
 * @param user - User to validate
 * @returns Validation result
 */
export function validateMigration(user: User): {
  isValid: boolean;
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check if publicPhotos exists
  if (!user.publicPhotos) {
    errors.push('publicPhotos field is missing');
  } else if (!Array.isArray(user.publicPhotos)) {
    errors.push('publicPhotos is not an array');
  } else {
    // Validate each photo object
    user.publicPhotos.forEach((photo, index) => {
      if (!photo.url) {
        errors.push(`Public photo ${index} is missing URL`);
      }
      if (!photo.nsfwTags) {
        warnings.push(`Public photo ${index} is missing NSFW tags`);
      }
      if (!photo.uploadedAt) {
        warnings.push(`Public photo ${index} is missing uploadedAt timestamp`);
      }
      if (photo.gallery !== 'public') {
        errors.push(`Public photo ${index} has incorrect gallery value: ${photo.gallery}`);
      }
    });
  }

  // Check if privatePhotos exists
  if (!user.privatePhotos) {
    errors.push('privatePhotos field is missing');
  } else if (!Array.isArray(user.privatePhotos)) {
    errors.push('privatePhotos is not an array');
  }

  // Check if privateGalleryAccess exists
  if (!user.privateGalleryAccess) {
    errors.push('privateGalleryAccess field is missing');
  } else if (typeof user.privateGalleryAccess !== 'object') {
    errors.push('privateGalleryAccess is not an object');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

/**
 * Generates a migration report for all users
 * 
 * @param users - Array of users to check
 * @returns Migration status report
 */
export function generateMigrationReport(users: User[]): {
  total: number;
  migrated: number;
  needsMigration: number;
  invalid: number;
  details: Array<{
    userId: string;
    status: 'migrated' | 'needs_migration' | 'invalid';
    errors?: string[];
    warnings?: string[];
  }>;
} {
  const details: Array<{
    userId: string;
    status: 'migrated' | 'needs_migration' | 'invalid';
    errors?: string[];
    warnings?: string[];
  }> = [];

  let migrated = 0;
  let needsMigration = 0;
  let invalid = 0;

  for (const user of users) {
    const validation = validateMigration(user);
    
    let status: 'migrated' | 'needs_migration' | 'invalid';
    
    if (validation.isValid) {
      if (user.publicPhotos && user.publicPhotos.length > 0) {
        status = 'migrated';
        migrated++;
      } else {
        status = 'needs_migration';
        needsMigration++;
      }
    } else {
      status = 'invalid';
      invalid++;
    }

    details.push({
      userId: user.userId,
      status,
      errors: validation.errors.length > 0 ? validation.errors : undefined,
      warnings: validation.warnings.length > 0 ? validation.warnings : undefined
    });
  }

  return {
    total: users.length,
    migrated,
    needsMigration,
    invalid,
    details
  };
}

/**
 * CLI-style migration runner
 * Logs progress to console
 */
export async function runMigration(
  getAllUsers: () => Promise<User[]>,
  saveUser: (user: User) => Promise<void>
): Promise<void> {
  console.log('Starting photo migration...\n');

  try {
    // Get all users
    console.log('Fetching users from database...');
    const users = await getAllUsers();
    console.log(`Found ${users.length} users\n`);

    // Generate pre-migration report
    console.log('Analyzing current state...');
    const preReport = generateMigrationReport(users);
    console.log(`  - Already migrated: ${preReport.migrated}`);
    console.log(`  - Need migration: ${preReport.needsMigration}`);
    console.log(`  - Invalid: ${preReport.invalid}\n`);

    if (preReport.needsMigration === 0) {
      console.log('No users need migration. Exiting.');
      return;
    }

    // Perform migration
    console.log(`Starting migration of ${preReport.needsMigration} users...\n`);
    
    const migratedUsers = batchMigratePhotos(users, (current, total, userId) => {
      const percent = Math.round((current / total) * 100);
      console.log(`[${percent}%] Migrating user ${current}/${total}: ${userId}`);
    });

    console.log('\nSaving migrated users to database...');
    
    // Save all migrated users
    for (let i = 0; i < migratedUsers.length; i++) {
      await saveUser(migratedUsers[i]);
      if ((i + 1) % 100 === 0) {
        console.log(`  Saved ${i + 1}/${migratedUsers.length} users`);
      }
    }

    console.log(`\nSaved all ${migratedUsers.length} users`);

    // Generate post-migration report
    console.log('\nVerifying migration...');
    const postReport = generateMigrationReport(migratedUsers);
    console.log(`  - Migrated: ${postReport.migrated}`);
    console.log(`  - Still need migration: ${postReport.needsMigration}`);
    console.log(`  - Invalid: ${postReport.invalid}`);

    // Show any issues
    if (postReport.invalid > 0) {
      console.log('\n⚠️  Warning: Some users have validation errors:');
      postReport.details
        .filter(d => d.status === 'invalid')
        .slice(0, 10) // Show first 10
        .forEach(d => {
          console.log(`  - ${d.userId}:`);
          d.errors?.forEach(e => console.log(`      ${e}`));
        });
    }

    console.log('\n✅ Migration complete!');
  } catch (error) {
    console.error('\n❌ Migration failed:', error);
    throw error;
  }
}
