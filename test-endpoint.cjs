const http = require('http');

// Test data
const testData = {
  id: 3,
  name: "API Test User",
  age: 35,
  distance: 2.1,
  avatarUrl: "https://example.com/api-test-avatar.jpg",
  isOnline: true,
  photos: ["api-photo1.jpg", "api-photo2.jpg"],
  bio: "This user was created via API test",
  about: "About API test user",
  lookingFor: "Testing API endpoints",
  height: 175,
  weight: 70,
  role: "Уні-актив",
  bodyType: "Спортивний",
  relationshipStatus: "У відкритих відносинах",
  interests: ["api testing", "debugging"],
  goals: ["integration testing"],
  hivStatus: "Негативний",
  alcohol: "Соціально",
  smoking: "Не курю",
  languages: ["Українська", "English"],
  socials: { instagram: "apitestuser" }
};

// Test POST request
const postData = JSON.stringify(testData);

const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/users',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  
  res.on('data', (chunk) => {
    console.log(`Body: ${chunk}`);
  });
  
  res.on('end', () => {
    console.log('Request completed');
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.write(postData);
req.end();