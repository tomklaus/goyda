const { exec } = require('child_process');
const fs = require('fs');

// Create dist directory if it doesn't exist
if (!fs.existsSync('dist')) {
  fs.mkdirSync('dist');
}

// Copy server.cjs to dist
fs.copyFileSync('server.cjs', 'dist/server.cjs');

console.log('Server build completed!');