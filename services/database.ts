import Database from 'better-sqlite3';
import path from 'path';
import { User, PhotoObject } from '../types.js';
import { generateUniqueUserId } from '../utils/userIdGenerator.js';

// Create or connect to the database
const db = new Database(path.join(process.cwd(), 'goyda.db'));

// Initialize the database with tables
const initializeDatabase = () => {
  // Create users table with all registration fields
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId TEXT NOT NULL UNIQUE,
      oauthProvider TEXT NOT NULL,
      oauthProviderId TEXT NOT NULL,
      email TEXT NOT NULL,
      city TEXT NOT NULL,
      actualLocation TEXT,
      name TEXT NOT NULL,
      age INTEGER NOT NULL,
      birthDate TEXT NOT NULL,
      distance REAL NOT NULL DEFAULT 0,
      avatarUrl TEXT NOT NULL,
      isOnline BOOLEAN NOT NULL DEFAULT 0,
      photos TEXT NOT NULL,
      privatePhotos TEXT DEFAULT '[]',
      privateGalleryAccess TEXT DEFAULT '{}',
      bio TEXT NOT NULL DEFAULT '',
      about TEXT NOT NULL DEFAULT '',
      lookingFor TEXT NOT NULL DEFAULT '',
      height INTEGER NOT NULL,
      weight INTEGER NOT NULL,
      penisSize INTEGER,
      role TEXT NOT NULL,
      bodyType TEXT,
      relationshipStatus TEXT,
      interests TEXT NOT NULL DEFAULT '[]',
      goals TEXT NOT NULL,
      hivStatus TEXT,
      alcohol TEXT,
      smoking TEXT,
      languages TEXT NOT NULL DEFAULT '[]',
      socials TEXT NOT NULL DEFAULT '{}',
      commercialServiceType TEXT,
      commercialSettings TEXT DEFAULT '{}',
      sexualProfile TEXT DEFAULT '{}',
      ageDisplayMode TEXT DEFAULT 'exact',
      nsfwBlurEnabled BOOLEAN DEFAULT 1,
      nsfwBlurThreshold INTEGER DEFAULT 50,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(oauthProvider, oauthProviderId)
    )
  `);

  // Create indexes for faster searches
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_users_name ON users (name);
    CREATE INDEX IF NOT EXISTS idx_users_userId ON users (userId);
    CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);
    CREATE INDEX IF NOT EXISTS idx_users_oauth ON users (oauthProvider, oauthProviderId);
  `);
};

// Initialize the database when the module is loaded
initializeDatabase();

// Convert User object to database format
const userToDbFormat = (user: User) => {
  return {
    id: user.id,
    userId: user.userId,
    oauthProvider: user.oauthProvider,
    oauthProviderId: user.oauthProviderId,
    email: user.email,
    city: user.city,
    actualLocation: user.actualLocation || null,
    name: user.name,
    age: user.age,
    birthDate: user.birthDate,
    distance: user.distance,
    avatarUrl: user.avatarUrl,
    isOnline: user.isOnline ? 1 : 0,
    photos: JSON.stringify(user.photos),
    privatePhotos: JSON.stringify(user.privatePhotos || []),
    privateGalleryAccess: JSON.stringify(user.privateGalleryAccess || {}),
    bio: user.bio,
    about: user.about,
    lookingFor: user.lookingFor,
    height: user.height,
    weight: user.weight,
    penisSize: user.penisSize || null,
    role: user.role,
    bodyType: user.bodyType || null,
    relationshipStatus: user.relationshipStatus || null,
    interests: JSON.stringify(user.interests),
    goals: JSON.stringify(user.goals),
    hivStatus: user.hivStatus || null,
    alcohol: user.alcohol || null,
    smoking: user.smoking || null,
    languages: JSON.stringify(user.languages),
    socials: JSON.stringify(user.socials),
    commercialServiceType: user.commercialServiceType || null,
    commercialSettings: JSON.stringify(user.commercialSettings || {}),
    sexualProfile: JSON.stringify(user.sexualProfile || {}),
    ageDisplayMode: user.ageDisplayMode || 'exact',
    nsfwBlurEnabled: user.nsfwBlurEnabled !== false ? 1 : 0,
    nsfwBlurThreshold: user.nsfwBlurThreshold || 50
  };
};

// Convert database row to User object
const dbToUserFormat = (row: any): User => {
  return {
    id: row.id,
    userId: row.userId,
    oauthProvider: row.oauthProvider,
    oauthProviderId: row.oauthProviderId,
    email: row.email,
    city: row.city,
    actualLocation: row.actualLocation,
    name: row.name,
    age: row.age,
    birthDate: row.birthDate,
    distance: row.distance,
    avatarUrl: row.avatarUrl,
    isOnline: row.isOnline === 1,
    photos: JSON.parse(row.photos),
    privatePhotos: JSON.parse(row.privatePhotos || '[]'),
    privateGalleryAccess: JSON.parse(row.privateGalleryAccess || '{}'),
    bio: row.bio,
    about: row.about,
    lookingFor: row.lookingFor,
    height: row.height,
    weight: row.weight,
    penisSize: row.penisSize,
    role: row.role,
    bodyType: row.bodyType,
    relationshipStatus: row.relationshipStatus,
    interests: JSON.parse(row.interests),
    goals: JSON.parse(row.goals),
    hivStatus: row.hivStatus,
    alcohol: row.alcohol,
    smoking: row.smoking,
    languages: JSON.parse(row.languages),
    socials: JSON.parse(row.socials),
    commercialServiceType: row.commercialServiceType,
    commercialSettings: JSON.parse(row.commercialSettings || '{}'),
    sexualProfile: JSON.parse(row.sexualProfile || '{}'),
    ageDisplayMode: row.ageDisplayMode || 'exact',
    nsfwBlurEnabled: row.nsfwBlurEnabled === 1,
    nsfwBlurThreshold: row.nsfwBlurThreshold || 50,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt
  };
};

// Save a user to the database
export const saveUser = (user: User): User => {
  const userData = userToDbFormat(user);
  
  const stmt = db.prepare(`
    INSERT INTO users (
      id, userId, oauthProvider, oauthProviderId, email, city, actualLocation,
      name, age, birthDate, distance, avatarUrl, isOnline, photos, privatePhotos, privateGalleryAccess,
      bio, about, lookingFor, height, weight, penisSize, role, bodyType, relationshipStatus,
      interests, goals, hivStatus, alcohol, smoking, languages, socials,
      commercialServiceType, commercialSettings, sexualProfile,
      ageDisplayMode, nsfwBlurEnabled, nsfwBlurThreshold
    ) VALUES (
      @id, @userId, @oauthProvider, @oauthProviderId, @email, @city, @actualLocation,
      @name, @age, @birthDate, @distance, @avatarUrl, @isOnline, @photos, @privatePhotos, @privateGalleryAccess,
      @bio, @about, @lookingFor, @height, @weight, @penisSize, @role, @bodyType, @relationshipStatus,
      @interests, @goals, @hivStatus, @alcohol, @smoking, @languages, @socials,
      @commercialServiceType, @commercialSettings, @sexualProfile,
      @ageDisplayMode, @nsfwBlurEnabled, @nsfwBlurThreshold
    )
    ON CONFLICT(id) DO UPDATE SET
      userId = @userId,
      oauthProvider = @oauthProvider,
      oauthProviderId = @oauthProviderId,
      email = @email,
      city = @city,
      actualLocation = @actualLocation,
      name = @name,
      age = @age,
      birthDate = @birthDate,
      distance = @distance,
      avatarUrl = @avatarUrl,
      isOnline = @isOnline,
      photos = @photos,
      privatePhotos = @privatePhotos,
      privateGalleryAccess = @privateGalleryAccess,
      bio = @bio,
      about = @about,
      lookingFor = @lookingFor,
      height = @height,
      weight = @weight,
      penisSize = @penisSize,
      role = @role,
      bodyType = @bodyType,
      relationshipStatus = @relationshipStatus,
      interests = @interests,
      goals = @goals,
      hivStatus = @hivStatus,
      alcohol = @alcohol,
      smoking = @smoking,
      languages = @languages,
      socials = @socials,
      commercialServiceType = @commercialServiceType,
      commercialSettings = @commercialSettings,
      sexualProfile = @sexualProfile,
      ageDisplayMode = @ageDisplayMode,
      nsfwBlurEnabled = @nsfwBlurEnabled,
      nsfwBlurThreshold = @nsfwBlurThreshold,
      updatedAt = CURRENT_TIMESTAMP
  `);
  
  stmt.run(userData);
  return getUserById(user.id) || user;
};

// Get a user by ID
export const getUserById = (id: number): User | null => {
  const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
  const row = stmt.get(id);
  
  if (!row) return null;
  return dbToUserFormat(row);
};

// Get a user by userId (public unique ID)
export const getUserByUserId = (userId: string): User | null => {
  const stmt = db.prepare('SELECT * FROM users WHERE userId = ?');
  const row = stmt.get(userId);
  
  if (!row) return null;
  return dbToUserFormat(row);
};

// Get a user by OAuth provider ID
export const getUserByOAuthId = (providerId: string, provider: string): User | null => {
  const stmt = db.prepare('SELECT * FROM users WHERE oauthProviderId = ? AND oauthProvider = ?');
  const row = stmt.get(providerId, provider);
  
  if (!row) return null;
  return dbToUserFormat(row);
};

// Get all users
export const getAllUsers = (): User[] => {
  const stmt = db.prepare('SELECT * FROM users ORDER BY createdAt DESC');
  const rows = stmt.all();
  
  return rows.map(row => dbToUserFormat(row));
};

// Delete a user by ID
export const deleteUser = (id: number): boolean => {
  const stmt = db.prepare('DELETE FROM users WHERE id = ?');
  const result = stmt.run(id);
  
  return result.changes > 0;
};

// Search users by name
export const searchUsersByName = (name: string): User[] => {
  const stmt = db.prepare('SELECT * FROM users WHERE name LIKE ? ORDER BY createdAt DESC');
  const rows = stmt.all(`%${name}%`);
  
  return rows.map(row => dbToUserFormat(row));
};

// Create a new user from registration data
export const createUser = (userData: Omit<User, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): User => {
  // Get all existing userIds to ensure uniqueness
  const existingUserIds = getAllUsers().map(u => u.userId);
  const uniqueUserId = generateUniqueUserId(existingUserIds);
  
  const newUser: User = {
    id: 0, // Will be auto-incremented
    userId: uniqueUserId,
    distance: 0,
    isOnline: false,
    bio: '',
    interests: [],
    languages: [],
    socials: {},
    ageDisplayMode: 'exact',
    nsfwBlurEnabled: true,
    nsfwBlurThreshold: 50,
    ...userData,
  };
  
  const data = userToDbFormat(newUser);
  
  const stmt = db.prepare(`
    INSERT INTO users (
      userId, oauthProvider, oauthProviderId, email, city, actualLocation,
      name, age, birthDate, distance, avatarUrl, isOnline, photos, privatePhotos, privateGalleryAccess,
      bio, about, lookingFor, height, weight, penisSize, role, bodyType, relationshipStatus,
      interests, goals, hivStatus, alcohol, smoking, languages, socials,
      commercialServiceType, commercialSettings, sexualProfile,
      ageDisplayMode, nsfwBlurEnabled, nsfwBlurThreshold
    ) VALUES (
      @userId, @oauthProvider, @oauthProviderId, @email, @city, @actualLocation,
      @name, @age, @birthDate, @distance, @avatarUrl, @isOnline, @photos, @privatePhotos, @privateGalleryAccess,
      @bio, @about, @lookingFor, @height, @weight, @penisSize, @role, @bodyType, @relationshipStatus,
      @interests, @goals, @hivStatus, @alcohol, @smoking, @languages, @socials,
      @commercialServiceType, @commercialSettings, @sexualProfile,
      @ageDisplayMode, @nsfwBlurEnabled, @nsfwBlurThreshold
    )
  `);
  
  const result = stmt.run(data);
  const createdUser = getUserById(Number(result.lastInsertRowid));
  
  if (!createdUser) {
    throw new Error('Failed to create user');
  }
  
  return createdUser;
};

// Check if user exists by email and OAuth provider
export const getUserByEmailAndProvider = (email: string, provider: string): User | null => {
  const stmt = db.prepare('SELECT * FROM users WHERE email = ? AND oauthProvider = ?');
  const row = stmt.get(email, provider);
  
  if (!row) return null;
  return dbToUserFormat(row);
};

// Check if user exists by OAuth provider ID
export const getUserByOAuthId = (providerId: string, provider: string): User | null => {
  const stmt = db.prepare('SELECT * FROM users WHERE oauthProviderId = ? AND oauthProvider = ?');
  const row = stmt.get(providerId, provider);
  
  if (!row) return null;
  return dbToUserFormat(row);
};

// Get user by userId (public ID)
export const getUserByUserId = (userId: string): User | null => {
  const stmt = db.prepare('SELECT * FROM users WHERE userId = ?');
  const row = stmt.get(userId);
  
  if (!row) return null;
  return dbToUserFormat(row);
};

// Get all existing userIds for uniqueness checking
export const getAllUserIds = (): string[] => {
  const stmt = db.prepare('SELECT userId FROM users');
  const rows = stmt.all() as { userId: string }[];
  return rows.map(row => row.userId);
};

export default {
  saveUser,
  getUserById,
  getAllUsers,
  deleteUser,
  searchUsersByName,
  createUser,
  getUserByEmailAndProvider,
  getUserByOAuthId,
  getUserByUserId,
  getAllUserIds,
};