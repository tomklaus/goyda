import Database from 'better-sqlite3';
import path from 'path';
import { User } from '../types.js';

// Create or connect to the database
const db = new Database(path.join(process.cwd(), 'goyda.db'));

// Initialize the database with tables
const initializeDatabase = () => {
  // Create users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      age INTEGER NOT NULL,
      distance REAL NOT NULL,
      avatarUrl TEXT NOT NULL,
      isOnline BOOLEAN NOT NULL,
      photos TEXT NOT NULL,
      bio TEXT NOT NULL,
      about TEXT NOT NULL,
      lookingFor TEXT NOT NULL,
      height INTEGER NOT NULL,
      weight INTEGER NOT NULL,
      role TEXT NOT NULL,
      bodyType TEXT NOT NULL,
      relationshipStatus TEXT NOT NULL,
      interests TEXT NOT NULL,
      goals TEXT NOT NULL,
      hivStatus TEXT NOT NULL,
      alcohol TEXT NOT NULL,
      smoking TEXT NOT NULL,
      languages TEXT NOT NULL,
      socials TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create an index on the name column for faster searches
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_users_name ON users (name)
  `);
};

// Initialize the database when the module is loaded
initializeDatabase();

// Convert User object to database format
const userToDbFormat = (user: User) => {
  return {
    id: user.id,
    name: user.name,
    age: user.age,
    distance: user.distance,
    avatarUrl: user.avatarUrl,
    isOnline: user.isOnline ? 1 : 0,
    photos: JSON.stringify(user.photos),
    bio: user.bio,
    about: user.about,
    lookingFor: user.lookingFor,
    height: user.height,
    weight: user.weight,
    role: user.role,
    bodyType: user.bodyType,
    relationshipStatus: user.relationshipStatus,
    interests: JSON.stringify(user.interests),
    goals: JSON.stringify(user.goals),
    hivStatus: user.hivStatus,
    alcohol: user.alcohol,
    smoking: user.smoking,
    languages: JSON.stringify(user.languages),
    socials: JSON.stringify(user.socials)
  };
};

// Convert database row to User object
const dbToUserFormat = (row: any): User => {
  return {
    id: row.id,
    name: row.name,
    age: row.age,
    distance: row.distance,
    avatarUrl: row.avatarUrl,
    isOnline: row.isOnline === 1,
    photos: JSON.parse(row.photos),
    bio: row.bio,
    about: row.about,
    lookingFor: row.lookingFor,
    height: row.height,
    weight: row.weight,
    role: row.role,
    bodyType: row.bodyType,
    relationshipStatus: row.relationshipStatus,
    interests: JSON.parse(row.interests),
    goals: JSON.parse(row.goals),
    hivStatus: row.hivStatus,
    alcohol: row.alcohol,
    smoking: row.smoking,
    languages: JSON.parse(row.languages),
    socials: JSON.parse(row.socials)
  };
};

// Save a user to the database
export const saveUser = (user: User): User => {
  const userData = userToDbFormat(user);
  
  const stmt = db.prepare(`
    INSERT INTO users (
      id, name, age, distance, avatarUrl, isOnline, photos, bio, about, lookingFor,
      height, weight, role, bodyType, relationshipStatus, interests, goals, hivStatus,
      alcohol, smoking, languages, socials
    ) VALUES (
      @id, @name, @age, @distance, @avatarUrl, @isOnline, @photos, @bio, @about, @lookingFor,
      @height, @weight, @role, @bodyType, @relationshipStatus, @interests, @goals, @hivStatus,
      @alcohol, @smoking, @languages, @socials
    )
    ON CONFLICT(id) DO UPDATE SET
      name = @name,
      age = @age,
      distance = @distance,
      avatarUrl = @avatarUrl,
      isOnline = @isOnline,
      photos = @photos,
      bio = @bio,
      about = @about,
      lookingFor = @lookingFor,
      height = @height,
      weight = @weight,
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

export default {
  saveUser,
  getUserById,
  getAllUsers,
  deleteUser,
  searchUsersByName
};