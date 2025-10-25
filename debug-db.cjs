const { saveUser, getUserById } = require('./dist/services/database.cjs');

// Test saving a user directly
console.log('Testing database functions directly');

const testUser = {
  id: 2,
  name: 'Jane Doe',
  age: 28,
  distance: 3.2,
  avatarUrl: 'https://example.com/avatar2.jpg',
  isOnline: true,
  photos: ['photo3.jpg', 'photo4.jpg'],
  bio: 'This is another bio',
  about: 'About Jane',
  lookingFor: 'Looking for relationships',
  height: 165,
  weight: 60,
  role: 'Пассив',
  bodyType: 'Середній',
  relationshipStatus: 'У відносинах',
  interests: ['reading', 'art'],
  goals: ['long-term'],
  hivStatus: 'Негативний',
  alcohol: 'Не вживаю',
  smoking: 'Не курю',
  languages: ['Українська', 'Французька'],
  socials: { instagram: 'janedoe' }
};

try {
  console.log('Saving user...');
  const savedUser = saveUser(testUser);
  console.log('User saved successfully:', savedUser.name);

  console.log('Retrieving user...');
  const retrievedUser = getUserById(2);
  console.log('User retrieved:', retrievedUser ? retrievedUser.name : 'Not found');
} catch (error) {
  console.error('Error:', error);
}