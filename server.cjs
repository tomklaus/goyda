const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { saveUser, getUserById, getAllUsers, deleteUser, searchUsersByName } = require('./dist/services/database.cjs');

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Get all users
app.get('/api/users', (req, res) => {
  try {
    const users = getAllUsers();
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get user by ID
app.get('/api/users/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const user = getUserById(id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Save/update user
app.post('/api/users', (req, res) => {
  try {
    const user = req.body;
    // Convert boolean values
    if (typeof user.isOnline === 'boolean') {
      user.isOnline = user.isOnline ? 1 : 0;
    }
    const savedUser = saveUser(user);
    res.json(savedUser);
  } catch (error) {
    console.error('Error saving user:', error);
    res.status(500).json({ error: 'Failed to save user' });
  }
});

// Delete user
app.delete('/api/users/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = deleteUser(id);
    
    if (!result) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// Search users by name
app.get('/api/users/search/:name', (req, res) => {
  try {
    const name = req.params.name;
    const users = searchUsersByName(name);
    res.json(users);
  } catch (error) {
    console.error('Error searching users:', error);
    res.status(500).json({ error: 'Failed to search users' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});