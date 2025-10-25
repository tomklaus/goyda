const { saveUser, getUserById, getAllUsers } = require('./dist/services/database.cjs');
const { currentUser } = require('./constants.js');

// Test saving a user
console.log('Saving user...');
const savedUser = saveUser(currentUser);
console.log('User saved:', savedUser.name);

// Test retrieving a user by ID
console.log('Retrieving user by ID...');
const retrievedUser = getUserById(0);
console.log('User retrieved:', retrievedUser ? retrievedUser.name : 'Not found');

// Test retrieving all users
console.log('Retrieving all users...');
const allUsers = getAllUsers();
console.log(`Found ${allUsers.length} users in the database`);

console.log('Test completed successfully!');