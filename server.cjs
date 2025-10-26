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

// Register new user with full registration data
app.post('/api/users/register', (req, res) => {
  try {
    const registrationData = req.body;
    
    // Generate unique userId if not provided
    const userId = registrationData.userId || `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Build user object from registration data
    const user = {
      userId,
      name: registrationData.name,
      birthDate: registrationData.birthDate,
      city: registrationData.city,
      actualLocation: registrationData.actualLocation || registrationData.city,
      height: registrationData.height,
      weight: registrationData.weight,
      penisSize: registrationData.penisSize,
      role: registrationData.role,
      goals: registrationData.goals,
      
      // Commercial services
      commercialServiceType: registrationData.commercialServiceType,
      commercialSettings: registrationData.commercialSettings ? JSON.stringify(registrationData.commercialSettings) : null,
      
      // Photos
      publicPhotos: registrationData.publicPhotos ? JSON.stringify(registrationData.publicPhotos) : '[]',
      privatePhotos: registrationData.privatePhotos ? JSON.stringify(registrationData.privatePhotos) : '[]',
      privateGalleryAccess: '{}',
      
      // Profile details
      about: registrationData.about,
      lookingFor: registrationData.lookingFor,
      bodyType: registrationData.bodyType,
      relationshipStatus: registrationData.relationshipStatus,
      hivStatus: registrationData.hivStatus,
      alcohol: registrationData.alcohol,
      smoking: registrationData.smoking,
      languages: registrationData.languages,
      interests: registrationData.interests,
      
      // Social contacts
      socials: registrationData.socials ? JSON.stringify(registrationData.socials) : null,
      
      // Sexual profile
      sexualProfile: registrationData.sexualProfile ? JSON.stringify(registrationData.sexualProfile) : null,
      
      // Settings
      ageDisplayMode: 'exact',
      nsfwBlurEnabled: 1,
      nsfwBlurThreshold: 50,
      
      // Defaults
      isOnline: 1,
      lastSeen: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
    
    const savedUser = saveUser(user);
    res.json({ 
      success: true, 
      userId: savedUser.userId,
      message: 'Registration completed successfully'
    });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to register user',
      details: error.message 
    });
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

// Update user profile
app.patch('/api/users/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const updates = req.body;
    
    // Get existing user
    const existingUser = getUserById(userId);
    if (!existingUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Merge updates with existing data
    const updatedUser = {
      ...existingUser,
      ...updates,
      userId, // Ensure userId doesn't change
    };
    
    // Convert boolean values
    if (typeof updatedUser.isOnline === 'boolean') {
      updatedUser.isOnline = updatedUser.isOnline ? 1 : 0;
    }
    if (typeof updatedUser.nsfwBlurEnabled === 'boolean') {
      updatedUser.nsfwBlurEnabled = updatedUser.nsfwBlurEnabled ? 1 : 0;
    }
    
    const savedUser = saveUser(updatedUser);
    res.json({
      success: true,
      user: savedUser,
      message: 'Profile updated successfully'
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to update user',
      details: error.message
    });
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

// Request private gallery access
app.post('/api/users/:userId/gallery/request', (req, res) => {
  try {
    const { userId } = req.params;
    const { requesterId } = req.body;
    
    const user = getUserById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const privateGalleryAccess = user.privateGalleryAccess ? JSON.parse(user.privateGalleryAccess) : {};
    
    // Check if already has access
    if (privateGalleryAccess[requesterId]?.status === 'granted') {
      return res.json({ 
        success: true, 
        status: 'granted',
        message: 'Access already granted' 
      });
    }
    
    // Check if request is pending
    if (privateGalleryAccess[requesterId]?.status === 'pending') {
      const requestedAt = new Date(privateGalleryAccess[requesterId].requestedAt);
      const daysSince = (Date.now() - requestedAt.getTime()) / (1000 * 60 * 60 * 24);
      
      if (daysSince < 15) {
        return res.json({
          success: false,
          status: 'pending',
          daysRemaining: Math.ceil(15 - daysSince),
          message: 'Request already pending'
        });
      }
    }
    
    // Create new request
    privateGalleryAccess[requesterId] = {
      status: 'pending',
      requestedAt: new Date().toISOString(),
      respondedAt: null
    };
    
    const updatedUser = saveUser({
      ...user,
      privateGalleryAccess: JSON.stringify(privateGalleryAccess)
    });
    
    res.json({
      success: true,
      status: 'pending',
      message: 'Access request sent'
    });
  } catch (error) {
    console.error('Error requesting gallery access:', error);
    res.status(500).json({ error: 'Failed to request access' });
  }
});

// Grant or deny private gallery access
app.post('/api/users/:userId/gallery/:action', (req, res) => {
  try {
    const { userId, action } = req.params;
    const { requesterId } = req.body;
    
    if (!['grant', 'deny', 'revoke'].includes(action)) {
      return res.status(400).json({ error: 'Invalid action' });
    }
    
    const user = getUserById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const privateGalleryAccess = user.privateGalleryAccess ? JSON.parse(user.privateGalleryAccess) : {};
    
    if (action === 'revoke') {
      delete privateGalleryAccess[requesterId];
    } else {
      privateGalleryAccess[requesterId] = {
        status: action === 'grant' ? 'granted' : 'denied',
        requestedAt: privateGalleryAccess[requesterId]?.requestedAt || new Date().toISOString(),
        respondedAt: new Date().toISOString()
      };
    }
    
    const updatedUser = saveUser({
      ...user,
      privateGalleryAccess: JSON.stringify(privateGalleryAccess)
    });
    
    res.json({
      success: true,
      message: `Access ${action}ed successfully`
    });
  } catch (error) {
    console.error('Error updating gallery access:', error);
    res.status(500).json({ error: 'Failed to update access' });
  }
});

// Check private gallery access status
app.get('/api/users/:userId/gallery/check/:requesterId', (req, res) => {
  try {
    const { userId, requesterId } = req.params;
    
    const user = getUserById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const privateGalleryAccess = user.privateGalleryAccess ? JSON.parse(user.privateGalleryAccess) : {};
    const accessInfo = privateGalleryAccess[requesterId];
    
    if (!accessInfo) {
      return res.json({ 
        hasAccess: false, 
        status: 'none',
        canRequest: true
      });
    }
    
    if (accessInfo.status === 'granted') {
      return res.json({ 
        hasAccess: true, 
        status: 'granted'
      });
    }
    
    if (accessInfo.status === 'pending') {
      const requestedAt = new Date(accessInfo.requestedAt);
      const daysSince = (Date.now() - requestedAt.getTime()) / (1000 * 60 * 60 * 24);
      
      return res.json({
        hasAccess: false,
        status: 'pending',
        daysRemaining: Math.ceil(15 - daysSince),
        canRequest: daysSince >= 15
      });
    }
    
    if (accessInfo.status === 'denied') {
      return res.json({
        hasAccess: false,
        status: 'denied',
        canRequest: false
      });
    }
    
    res.json({ hasAccess: false, status: 'unknown' });
  } catch (error) {
    console.error('Error checking gallery access:', error);
    res.status(500).json({ error: 'Failed to check access' });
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