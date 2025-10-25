const Database = require('better-sqlite3');
const path = require('path');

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
  
  console.log('Database initialized successfully');
};

// Test the database initialization
initializeDatabase();

// Insert a test user
const stmt = db.prepare(`
  INSERT INTO users (
    id, name, age, distance, avatarUrl, isOnline, photos, bio, about, lookingFor,
    height, weight, role, bodyType, relationshipStatus, interests, goals, hivStatus,
    alcohol, smoking, languages, socials
  ) VALUES (
    0, 'Test User', 25, 0, 'https://example.com/avatar.jpg', 1, '["photo1.jpg","photo2.jpg"]', 
    'Test bio', 'Test about', 'Looking for friends', 180, 75, 'Актив', 'Спортивний', 
    'Холостий', '["interest1","interest2"]', '["goal1","goal2"]', 'Негативний', 
    'Соціально', 'Не курю', '["Українська","Англійська"]', '{"instagram":"testuser"}'
  )
  ON CONFLICT(id) DO UPDATE SET
    name = 'Test User',
    age = 25,
    updatedAt = CURRENT_TIMESTAMP
`);

const result = stmt.run();
console.log('Test user inserted/updated:', result);

// Retrieve the test user
const getUserStmt = db.prepare('SELECT * FROM users WHERE id = 0');
const user = getUserStmt.get();
console.log('Retrieved user:', user);

console.log('Database test completed successfully!');