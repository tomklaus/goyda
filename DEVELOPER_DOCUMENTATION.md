# Developer Documentation - Extended Registration System

## Overview

This documentation covers the extended user profile registration system implemented for the goyda.men PWA dating application. The system includes a comprehensive 7-page registration flow, extended database schema, photo processing pipeline, and API endpoints.

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Database Schema](#database-schema)
3. [Registration Flow](#registration-flow)
4. [API Endpoints](#api-endpoints)
5. [Data Structures](#data-structures)
6. [Utilities](#utilities)
7. [Photo Processing](#photo-processing)
8. [Storage Management](#storage-management)
9. [Usage Examples](#usage-examples)

---

## Architecture Overview

### Technology Stack
- **Frontend**: React + TypeScript
- **Backend**: Express.js (Node.js)
- **Database**: SQLite with better-sqlite3
- **Storage**: LocalStorage for auto-save
- **Image Hosting**: ImgBB API
- **NSFW Detection**: NsfwSpy ML model

### Key Features
- 7-page progressive disclosure registration
- Auto-save every 30 seconds
- Photo upload with compression and NSFW classification
- Private gallery access control
- Commercial services configuration
- Age range system
- Ukrainian language UI

---

## Database Schema

### Extended User Table

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  birthDate TEXT NOT NULL,
  city TEXT NOT NULL,
  actualLocation TEXT,
  height INTEGER,
  weight INTEGER,
  penisSize INTEGER,
  role TEXT,
  goals TEXT,
  
  -- Photos
  publicPhotos TEXT DEFAULT '[]',
  privatePhotos TEXT DEFAULT '[]',
  privateGalleryAccess TEXT DEFAULT '{}',
  
  -- Commercial Services
  commercialServiceType TEXT,
  commercialSettings TEXT DEFAULT '{}',
  
  -- Profile Details
  about TEXT,
  lookingFor TEXT,
  bodyType TEXT,
  relationshipStatus TEXT,
  hivStatus TEXT,
  alcohol TEXT,
  smoking TEXT,
  languages TEXT,
  interests TEXT,
  
  -- Social Contacts
  socials TEXT,
  
  -- Sexual Profile
  sexualProfile TEXT DEFAULT '{}',
  
  -- Settings
  ageDisplayMode TEXT DEFAULT 'exact',
  nsfwBlurEnabled BOOLEAN DEFAULT 1,
  nsfwBlurThreshold INTEGER DEFAULT 50,
  
  -- Metadata
  isOnline BOOLEAN DEFAULT 1,
  lastSeen TEXT,
  createdAt TEXT DEFAULT CURRENT_TIMESTAMP
);
```

### Field Descriptions

#### Basic Information
- `userId`: Unique identifier (format: `user_timestamp_randomstring`)
- `name`: User's display name (1-50 characters)
- `birthDate`: ISO date string (must be 18+)
- `city`: Primary city location
- `actualLocation`: Current/temporary location
- `height`: Height in cm (140-220)
- `weight`: Weight in kg (40-200)
- `penisSize`: Size in cm (5-30)
- `role`: Sexual role (7 options)
- `goals`: Array of dating goals (JSON string)

#### Photos (JSON Strings)
- `publicPhotos`: Array of PhotoObject (1-6 photos, mandatory)
- `privatePhotos`: Array of PhotoObject (0-6 photos, optional)
- `privateGalleryAccess`: Object mapping userId to access status

#### Commercial Services
- `commercialServiceType`: "open" | "non-commercial" | "commercial-only"
- `commercialSettings`: Object with rates, formats, boundaries, etc.

#### Profile Details
- `about`: Personal description (max 1000 chars)
- `lookingFor`: Partner preferences (max 1000 chars)
- `interests`: Array of interest tags (JSON string)
- `languages`: Array of spoken languages (JSON string)

#### Sexual Profile (JSON String)
Object containing:
- `experienceLevel`, `condomPreference`, `circumcision`
- `favoritePositions`, `sexFrequency`, `groupSex`
- `favoriteActivities`, `toysAccessories`
- `locationPreferences`, `aftercarePreferences`
- `fetishes`, `bdsmRoles`

---

## Registration Flow

### Page Structure

```
Registration Flow (7 pages total)
├── Page 1: Basic Information (mandatory)
├── Page 2: Service Type Selection (mandatory)
├── Page 2a: Commercial Config (conditional - if not non-commercial)
├── Page 3: Photo Galleries (mandatory public, optional private)
├── Page 4: Profile Details (optional)
├── Page 5: Social Contacts (optional)
├── Page 6: Sexual Profile (optional)
└── Page 7: Review & Submit
```

### Page Navigation Logic

```typescript
// Skip page 2a if non-commercial selected
if (currentPage === 2 && data.commercialServiceType === 'non-commercial') {
  nextPage = 3;
}

// When going back, also skip 2a if applicable
if (currentPage === 3 && data.commercialServiceType === 'non-commercial') {
  prevPage = 2;
}
```

### Auto-Save System

Data automatically saves to localStorage every 30 seconds:
- **Storage Key**: `goyda_registration_data_v2`
- **Timestamp Key**: `goyda_registration_timestamp`
- **Expiration**: 30 days
- **Cleanup**: Automatic on load if expired

```typescript
import { setupAutoSave } from './utils/registrationStorage';

const cleanup = setupAutoSave(() => registrationData);
// Returns cleanup function to call on unmount
```

---

## API Endpoints

### Base URL
```
http://localhost:3001/api
```

### 1. Register New User

**Endpoint**: `POST /api/users/register`

**Request Body**:
```json
{
  "name": "Олександр",
  "birthDate": "1995-05-15",
  "city": "Київ",
  "height": 180,
  "weight": 75,
  "penisSize": 17,
  "role": "Універсал",
  "goals": ["Серйозні стосунки", "Дружба"],
  "publicPhotos": [
    {
      "url": "https://i.ibb.co/...",
      "nsfwTags": { "neutral": 0.95, "sexy": 0.03, "porn": 0.01, "hentai": 0.01, "drawing": 0 },
      "uploadedAt": "2024-01-15T10:30:00Z",
      "gallery": "public"
    }
  ],
  "about": "Привіт! Люблю подорожувати...",
  "interests": ["Подорожі", "Фотографія", "Кіно"],
  "commercialServiceType": "non-commercial"
}
```

**Response**:
```json
{
  "success": true,
  "userId": "user_1705315800000_xyz123abc",
  "message": "Registration completed successfully"
}
```

### 2. Update User Profile

**Endpoint**: `PATCH /api/users/:userId`

**Request Body** (partial update):
```json
{
  "about": "Updated description",
  "interests": ["New", "Tags"],
  "nsfwBlurThreshold": 60
}
```

**Response**:
```json
{
  "success": true,
  "user": { /* full user object */ },
  "message": "Profile updated successfully"
}
```

### 3. Request Private Gallery Access

**Endpoint**: `POST /api/users/:userId/gallery/request`

**Request Body**:
```json
{
  "requesterId": "user_123456789_abc"
}
```

**Response** (new request):
```json
{
  "success": true,
  "status": "pending",
  "message": "Access request sent"
}
```

**Response** (already pending):
```json
{
  "success": false,
  "status": "pending",
  "daysRemaining": 12,
  "message": "Request already pending"
}
```

### 4. Grant/Deny Gallery Access

**Endpoint**: `POST /api/users/:userId/gallery/:action`

**Actions**: `grant`, `deny`, `revoke`

**Request Body**:
```json
{
  "requesterId": "user_123456789_abc"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Access granted successfully"
}
```

### 5. Check Gallery Access Status

**Endpoint**: `GET /api/users/:userId/gallery/check/:requesterId`

**Response** (granted):
```json
{
  "hasAccess": true,
  "status": "granted"
}
```

**Response** (pending):
```json
{
  "hasAccess": false,
  "status": "pending",
  "daysRemaining": 8,
  "canRequest": false
}
```

**Response** (none):
```json
{
  "hasAccess": false,
  "status": "none",
  "canRequest": true
}
```

---

## Data Structures

### PhotoObject

```typescript
interface PhotoObject {
  url: string;                    // ImgBB hosted URL
  nsfwTags: {
    neutral: number;              // 0-1 confidence
    sexy: number;
    porn: number;
    hentai: number;
    drawing: number;              // Always 0 per spec
  };
  uploadedAt: string;             // ISO timestamp
  gallery: 'public' | 'private';
}
```

### PrivateGalleryAccessRequest

```typescript
interface PrivateGalleryAccessRequest {
  status: 'pending' | 'granted' | 'denied';
  requestedAt: string;            // ISO timestamp
  respondedAt: string | null;
}

// Stored as: { [requesterId: string]: PrivateGalleryAccessRequest }
```

### CommercialSettings

```typescript
interface CommercialSettings {
  // Block 1: Formats and Role
  formats?: string[];             // e.g., ["escort", "massage", "online"]
  role?: string;                  // "passive", "active", "versatile"
  
  // Block 2: Location and Availability
  locationFormats?: string[];     // "incall", "outcall", "online_only"
  geography?: string[];           // "city", "region", "country", "abroad"
  availability?: string[];        // "weekdays", "weekends", etc.
  minNoticeTime?: number;         // Hours
  minDuration?: number;           // Minutes
  
  // Block 3: Safety and Boundaries
  mandatoryConditions?: string[];
  protection?: string[];
  photoConsent?: string;
  boundaries?: string;            // Text field
  comfortRequirements?: string;   // Text field
  
  // Block 4: Financial Terms
  rateHourly?: number;            // UAH
  rateNight?: number;             // UAH
  rateCustom?: string;
  cancellationFee?: number;       // UAH
  paymentMethods?: string[];      // "cash", "card_transfer"
  transportCosts?: string;        // "included", "separate", "negotiable"
}
```

### SexualProfile

```typescript
interface SexualProfile {
  experienceLevel?: string;
  condomPreference?: string;
  circumcision?: string;
  favoritePositions?: string[];
  sexFrequency?: string;
  groupSex?: string;
  substanceAttitude?: string;
  favoriteActivities?: string[];
  toysAccessories?: string[];
  locationPreferences?: string[];
  aftercarePreferences?: string[];
  fetishes?: string[];
  bdsmRoles?: string[];
}
```

---

## Utilities

### Age Utilities

```typescript
import { calculateAge, getAgeRangeLabel, doesAgeRangeOverlap } from './utils/ageUtils';

// Calculate exact age
const age = calculateAge('1995-05-15'); // Returns: 28

// Get age range label
const rangeLabel = getAgeRangeLabel(28); // Returns: "27-30"

// Check if user's age range overlaps with search range
const overlaps = doesAgeRangeOverlap(28, 25, 35); // Returns: true

// Validate birth date
const validation = validateBirthDate('1995-05-15');
// Returns: { valid: true } or { valid: false, error: "Невалідна дата" }
```

### Age Ranges

```typescript
const AGE_RANGES = [
  { min: 18, max: 20, label: '18-20' },
  { min: 21, max: 26, label: '21-26' },
  { min: 27, max: 30, label: '27-30' },
  { min: 31, max: 35, label: '31-35' },
  { min: 35, max: 39, label: '35-39' },
  { min: 40, max: 45, label: '40-45' },
  { min: 46, max: 49, label: '46-49' },
  { min: 50, max: 999, label: '50+' }
];
```

---

## Photo Processing

### Upload Pipeline

```typescript
import { processPhoto } from './utils/photoProcessing';

const handlePhotoUpload = async (file: File) => {
  try {
    const photoObject = await processPhoto(
      file,
      'public', // or 'private'
      (status) => console.log(status) // Progress callback
    );
    
    // photoObject ready to add to publicPhotos/privatePhotos array
  } catch (error) {
    console.error('Upload failed:', error);
  }
};
```

### Processing Steps

1. **Validation**: File size (max 10MB), format (JPG/PNG/WEBP/GIF), dimensions (min 500px)
2. **Compression**: Static images compressed to max 800px (GIFs preserved)
3. **Upload**: Sent to ImgBB API
4. **Classification**: NSFW detection using NsfwSpy
5. **Return**: PhotoObject with URL and NSFW tags

### NSFW Blur Logic

```typescript
import { shouldBlurPhoto } from './utils/photoProcessing';

const photo: PhotoObject = {
  url: "...",
  nsfwTags: { neutral: 0.3, sexy: 0.5, porn: 0.2, hentai: 0, drawing: 0 },
  uploadedAt: "...",
  gallery: "public"
};

const shouldBlur = shouldBlurPhoto(photo.nsfwTags, 50);
// Returns: true (because (20 + 50) * 100 = 70 > 50)

// Formula: (porn + sexy) * 100 > threshold
```

---

## Storage Management

### Registration Storage

```typescript
import {
  saveRegistrationData,
  loadRegistrationData,
  clearRegistrationData,
  setupAutoSave,
  isPageComplete
} from './utils/registrationStorage';

// Save data
saveRegistrationData({
  name: "Олександр",
  birthDate: "1995-05-15",
  currentPage: 3
});

// Load data (with 30-day expiration check)
const data = loadRegistrationData();

// Check if page is complete
const page1Complete = isPageComplete(1, data);

// Setup auto-save (30 second intervals)
const cleanup = setupAutoSave(() => getCurrentData());
// Don't forget to call cleanup() on unmount

// Clear all registration data
clearRegistrationData();
```

### Storage Keys

```typescript
const STORAGE_KEYS = {
  registrationData: 'goyda_registration_data_v2',
  registrationTimestamp: 'goyda_registration_timestamp',
  currentPage: 'goyda_registration_current_page',
  isLoggedIn: 'isLoggedIn',
  currentUser: 'goyda_current_user',
  editModeData: 'goyda_edit_mode_data'
};
```

---

## Usage Examples

### Complete Registration Flow

```typescript
import RegistrationFlow from './components/registration/RegistrationFlow';

function App() {
  const handleRegistrationComplete = async (userId: string) => {
    console.log('Registration complete!', userId);
    // Redirect to profile or main app
  };

  return (
    <RegistrationFlow onComplete={handleRegistrationComplete} />
  );
}
```

### Submitting Registration via API

```typescript
const submitRegistration = async (registrationData: RegistrationData) => {
  try {
    const response = await fetch('http://localhost:3001/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registrationData)
    });
    
    const result = await response.json();
    
    if (result.success) {
      return result.userId;
    } else {
      throw new Error(result.error);
    }
  } catch (error) {
    console.error('Registration failed:', error);
    throw error;
  }
};
```

### Updating Profile

```typescript
const updateProfile = async (userId: string, updates: Partial<User>) => {
  const response = await fetch(`http://localhost:3001/api/users/${userId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
  });
  
  return response.json();
};

// Example: Update interests
await updateProfile('user_123', {
  interests: ['Подорожі', 'Фотографія', 'Музика']
});
```

### Private Gallery Access Flow

```typescript
// 1. Request access
const requestAccess = async (ownerId: string, requesterId: string) => {
  const response = await fetch(
    `http://localhost:3001/api/users/${ownerId}/gallery/request`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requesterId })
    }
  );
  return response.json();
};

// 2. Check status
const checkAccess = async (ownerId: string, requesterId: string) => {
  const response = await fetch(
    `http://localhost:3001/api/users/${ownerId}/gallery/check/${requesterId}`
  );
  return response.json();
};

// 3. Grant/deny access (owner action)
const grantAccess = async (ownerId: string, requesterId: string) => {
  const response = await fetch(
    `http://localhost:3001/api/users/${ownerId}/gallery/grant`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requesterId })
    }
  );
  return response.json();
};
```

---

## Validation Constraints

### Field Limits

```typescript
const VALIDATION_CONSTRAINTS = {
  name: { min: 1, max: 50 },
  age: { min: 18, max: 100 },
  height: { min: 140, max: 220 },
  weight: { min: 40, max: 200 },
  penisSize: { min: 5, max: 30 },
  about: { max: 1000 },
  lookingFor: { max: 1000 },
  photos: {
    public: { min: 1, max: 6 },
    private: { min: 0, max: 6 },
    maxFileSize: 10 * 1024 * 1024, // 10 MB
    minResolution: 500, // px
    allowedFormats: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
  }
};
```

---

## Error Handling

### Common Errors

**Validation Errors**:
```json
{
  "error": "Невалідна адреса електронної пошти"
}
```

**API Errors**:
```json
{
  "success": false,
  "error": "Failed to register user",
  "details": "Detailed error message"
}
```

### Error Messages (Ukrainian)

- `"Файл занадто великий. Максимум 10 МБ"`
- `"Фото занадто мале. Мінімум 500px"`
- `"Підтримуються лише JPG, PNG, WEBP, GIF"`
- `"Невалідна дата"`
- `"Вам повинно бути мінімум 18 років"`
- `"Невалідний номер телефону. Формат: +380XXXXXXXXX"`

---

## Configuration

### ImgBB API

```typescript
const IMGBB_CONFIG = {
  apiKey: 'fa4f01b7aa9bf5e94bfc3a4b30d94f0f',
  uploadUrl: 'https://api.imgbb.com/1/upload'
};
```

### NsfwSpy Model

```typescript
const NSFWSPY_CONFIG = {
  modelUrl: 'https://cdn.jsdelivr.net/gh/NsfwSpy/NsfwSpy.js@main/models/mobilenet-v1.0.0/model.json',
  categories: ['pornography', 'sexy', 'hentai', 'neutral'],
  drawingValue: 0 // Always set to 0
};
```

---

## Best Practices

### 1. Always Validate User Input
```typescript
const validation = validateImageFile(file);
if (!validation.valid) {
  alert(validation.error);
  return;
}
```

### 2. Handle Auto-Save Cleanup
```typescript
useEffect(() => {
  const cleanup = setupAutoSave(() => data);
  return cleanup; // Cleanup on unmount
}, [data]);
```

### 3. Check Access Before Showing Private Content
```typescript
const { hasAccess } = await checkAccess(ownerId, currentUserId);
if (hasAccess) {
  // Show private photos
}
```

### 4. Use Type Guards
```typescript
import type { PhotoObject, User } from './types';

const isPhotoObject = (obj: any): obj is PhotoObject => {
  return obj && typeof obj.url === 'string' && obj.nsfwTags;
};
```

---

## Troubleshooting

### Registration Not Saving
- Check localStorage quota
- Verify auto-save is setup correctly
- Check for expired data (>30 days)

### Photos Not Uploading
- Verify ImgBB API key
- Check file size (<10MB)
- Ensure file format is supported
- Check network connectivity

### API Errors
- Verify server is running on port 3001
- Check database file exists and is writable
- Ensure request body format matches expected structure

---

## Version History

- **v2.0** (2024-01): Complete extended registration system
  - 7-page registration flow
  - Photo upload with NSFW detection
  - Private gallery access control
  - Commercial services configuration
  - Auto-save with expiration
  - Age range system
  - Ukrainian language support

---

## Support

For issues or questions, refer to:
- Source code documentation (inline comments)
- TypeScript type definitions
- API endpoint tests in `/test-*.cjs` files
