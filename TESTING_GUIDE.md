# Registration Flow Testing Guide

## Overview
This document provides comprehensive testing instructions for the complete user registration system implementation for goyda.men PWA.

## Pre-requisites

Before testing, ensure:
1. All dependencies are installed: `npm install`
2. Development server is running: `npm run dev`
3. Database is initialized (automatic on first run)

## Test Scenarios

### 1. Complete Registration Flow (New User)

#### Test Steps:
1. **Login Page**
   - Open application (should show login page if not logged in)
   - Verify all 5 OAuth providers are visible:
     - Google
     - Facebook
     - X.com (Twitter)
     - Telegram
     - Discord
   - Click any provider button
   - Verify loading state appears
   - **Expected**: Should navigate to Community Rules page

2. **Community Rules**
   - Verify all 9 rule sections are displayed:
     1. Вікові обмеження (18+)
     2. Модерація контенту
     3. Блокування
     4. Запити на зустріч
     5. Конфіденційність
     6. Заборонений контент
     7. Повага та толерантність
     8. Безпека
     9. Відповідальність
   - Scroll through all rules
   - Verify checkbox is unchecked by default
   - Verify "Продовжити" button is disabled
   - Check the agreement checkbox
   - Verify "Продовжити" button becomes enabled
   - Click "Назад" - should return to login
   - Re-login and accept rules again
   - Click "Продовжити"
   - **Expected**: Should navigate to Profile Setup Form, Step 1

3. **Profile Setup - Step 1: Basic Information**
   - Verify step indicator shows step 1/5
   - Verify form fields:
     - Ім'я (Name) - pre-filled from OAuth
     - Дата народження (Birth Date) - empty
     - Email - pre-filled from OAuth
     - Місто (City) - dropdown with 70+ Ukrainian cities
     - Фактичне місцезнаходження (optional) - empty
   
   **Test Case 1.1: Age Validation (Under 18)**
   - Enter birthdate for someone under 18
   - Click "Далі"
   - **Expected**: Error message "Вам має бути 18+ років"
   
   **Test Case 1.2: Age Validation (Exactly 18)**
   - Calculate date exactly 18 years ago from today
   - Enter that birthdate
   - Select a city
   - Click "Далі"
   - **Expected**: Should proceed to Step 2
   
   **Test Case 1.3: Missing Required Fields**
   - Leave city empty
   - Click "Далі"
   - **Expected**: Error message "Оберіть місто зі списку"
   
   **Test Case 1.4: Valid Data**
   - Fill all required fields with valid data
   - Click "Далі"
   - **Expected**: Data should auto-save, proceed to Step 2

4. **Profile Setup - Step 2: Physical Attributes**
   - Verify step indicator shows step 2/5
   - Verify form fields:
     - Зріст (Height) in cm
     - Вага (Weight) in kg
     - Роль у сексі (Role) - dropdown with 5 options
     - Тип статури (Body Type) - optional dropdown
   
   **Test Case 2.1: Height Validation**
   - Enter height < 140 cm
   - **Expected**: Validation error
   - Enter height > 220 cm
   - **Expected**: Validation error
   - Enter height = 175 cm
   - **Expected**: Valid
   
   **Test Case 2.2: Weight Validation**
   - Enter weight < 40 kg
   - **Expected**: Validation error
   - Enter weight > 200 kg
   - **Expected**: Validation error
   - Enter weight = 70 kg
   - **Expected**: Valid
   
   **Test Case 2.3: Role Selection**
   - Leave role empty
   - Click "Далі"
   - **Expected**: Error "Роль обов'язкова"
   - Select any role
   - Click "Далі"
   - **Expected**: Proceed to Step 3

5. **Profile Setup - Step 3: Preferences**
   - Verify step indicator shows step 3/5
   - Verify form fields:
     - Мета знайомства - checkboxes (at least 1 required)
     - Про себе - textarea (max 500 chars, optional)
     - Що шукаю - textarea (max 500 chars, optional)
   
   **Test Case 3.1: Goals Validation**
   - Click "Далі" without selecting any goals
   - **Expected**: Error "Оберіть хоча б одну мету"
   
   **Test Case 3.2: Character Limit**
   - Type 501 characters in "Про себе"
   - **Expected**: Cannot type more than 500 characters
   - Verify character counter shows "500 / 500"
   
   **Test Case 3.3: Valid Data**
   - Select multiple goals
   - Fill optional fields
   - Click "Далі"
   - **Expected**: Proceed to Step 4

6. **Profile Setup - Step 4: Photo Upload**
   - Verify step indicator shows step 4/5
   - Verify photo grid (3 columns)
   - Verify "Додати фото" button
   
   **Test Case 4.1: No Photos**
   - Click "Далі" without uploading photos
   - **Expected**: Button should be disabled
   
   **Test Case 4.2: File Size Validation**
   - Attempt to upload file > 10MB
   - **Expected**: Error "Файл занадто великий (макс. 10 МБ)"
   
   **Test Case 4.3: File Format Validation**
   - Attempt to upload .gif or .bmp file
   - **Expected**: Error "Підтримуються лише JPG, PNG, WEBP"
   
   **Test Case 4.4: Single Photo Upload**
   - Upload 1 valid photo (JPG/PNG/WEBP, < 10MB)
   - **Expected**: 
     - Loading state during upload
     - Photo appears in grid with "Аватар" badge
     - "Далі" button becomes enabled
   
   **Test Case 4.5: Multiple Photos**
   - Upload 5 more photos (total 6)
   - **Expected**: 
     - All photos displayed in grid
     - "Додати фото" button disappears (max 6 reached)
   
   **Test Case 4.6: Photo Reordering**
   - Click "Зробити аватаром" on 3rd photo
   - **Expected**: 
     - Photo moves to first position
     - "Аватар" badge moves to new first photo
   
   **Test Case 4.7: Photo Deletion**
   - Click "×" button on a photo
   - **Expected**: 
     - Photo removed from grid
     - "Додати фото" button reappears
   
   **Test Case 4.8: Image Compression**
   - Upload photo larger than 720p
   - **Expected**: 
     - Image automatically resized to 720p max dimension
     - Maintains aspect ratio
   
   **Test Case 4.9: NSFW Classification**
   - Upload photo and wait for processing
   - Check browser console for NSFW tags
   - **Expected**: Console shows NSFW classification percentages:
     - neutral: X%
     - sexy: X%
     - porn: X%
     - hentai: X%
     - drawing: X%
   
   **Test Case 4.10: Complete Step**
   - Ensure at least 1 photo uploaded
   - Click "Далі"
   - **Expected**: Proceed to Step 5

7. **Profile Setup - Step 5: Review & Submit**
   - Verify step indicator shows step 5/5
   - Verify all data sections displayed:
     - Основна інформація (with "Редагувати" button)
     - Фізичні дані (with "Редагувати" button)
     - Інтереси (with "Редагувати" button)
     - Фотографії (with "Редагувати" button)
   
   **Test Case 5.1: Data Review**
   - Verify all entered data is correctly displayed
   - Verify photo count is correct
   - Verify photos are displayed
   
   **Test Case 5.2: Edit Navigation**
   - Click "Редагувати" on Step 1
   - **Expected**: Navigate back to Step 1 with data preserved
   - Click "Далі" to return to Step 5
   - **Expected**: Return to review page
   
   **Test Case 5.3: Final Submission**
   - Click "Завершити реєстрацію"
   - **Expected**:
     - Button shows "Створення профілю..." loading state
     - User created in database
     - Session saved
     - Navigate to main app (search page)
     - Bottom navigation visible

### 2. Returning User Flow

#### Test Steps:
1. Complete registration as per Test 1
2. Close browser/clear cookies (but keep localStorage)
3. Reopen application
4. **Expected**: 
   - Should auto-login
   - Show main app immediately (skip registration flow)

### 3. Existing User Login

#### Test Steps:
1. Complete registration once
2. Logout from profile page
3. Return to login page
4. Login with SAME OAuth provider
5. **Expected**:
   - User existence detected
   - Skip Community Rules and Profile Setup
   - Navigate directly to main app

### 4. Auto-Save & Data Restoration

#### Test Steps:
1. Start registration, complete Step 1
2. Wait 30+ seconds (auto-save interval)
3. Close browser tab
4. Reopen application
5. **Expected**:
   - Show login page
   - Login with OAuth
   - Accept community rules
   - **Should auto-restore to Step 2 with Step 1 data preserved**

**Test Case 4.1: Data Expiry**
1. Modify storage.ts to set ABANDONED_REGISTRATION_DAYS to 0.0001 (for testing)
2. Start registration
3. Wait 10 seconds
4. Refresh page
5. **Expected**: Auto-saved data should be cleared

### 5. Form Navigation

#### Test Steps:
1. Complete Steps 1-3
2. On Step 4, click "Назад"
3. **Expected**: Return to Step 3 with data preserved
4. Continue clicking "Назад" until Step 1
5. **Expected**: Each step shows previously entered data

### 6. Validation Error States

#### Test Steps:
Test all field validations as documented in sections 3-6 above.

### 7. Session Management

#### Test Steps:
1. Complete registration
2. Check localStorage:
   - `goyda_current_user_id` should exist
   - `goyda_is_logged_in` should be "true"
3. Logout from profile
4. Check localStorage:
   - Both keys should be removed
5. Login again
6. **Expected**: Session restored

## Database Verification

After completing registration, verify database contains:

```sql
SELECT * FROM users ORDER BY id DESC LIMIT 1;
```

Should show:
- userId: 10 random letters
- oauthProvider: selected provider
- oauthProviderId: unique ID
- email: user's email
- All profile fields populated
- photos: JSON array with PhotoObject structure:
  ```json
  [{
    "url": "https://i.ibb.co/...",
    "nsfwTags": {
      "neutral": 85.5,
      "sexy": 10.2,
      "porn": 2.1,
      "hentai": 1.5,
      "drawing": 0.7
    },
    "uploadedAt": "2024-01-15T10:30:00.000Z"
  }]
  ```

## Performance Testing

1. **Photo Upload Speed**
   - Upload 6 photos simultaneously
   - Measure total time
   - **Expected**: < 30 seconds for all uploads

2. **NSFW Classification Speed**
   - First image (model loading): 2-5 seconds
   - Subsequent images: < 1 second each

3. **Form Validation Response**
   - All validations should be instant (< 100ms)

## Browser Compatibility

Test on:
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Known Limitations (Dev Environment)

1. **OAuth Simulation**: Real OAuth not implemented, using mock data
2. **ImgBB API**: Requires internet connection for image uploads
3. **NSFW.js Model**: Downloads 4MB model on first use

## Success Criteria

✅ All test cases pass
✅ No console errors
✅ All Ukrainian text displayed correctly
✅ Form data persists through navigation
✅ Auto-save works correctly
✅ Photos upload and classify successfully
✅ Database stores all data correctly
✅ Session management works
✅ Age validation prevents under-18 users
✅ All validation constraints enforced

## Regression Testing Checklist

When making changes, re-test:
- [ ] Complete registration flow (new user)
- [ ] Existing user login
- [ ] Age validation (18+ requirement)
- [ ] Photo upload with NSFW classification
- [ ] Form auto-save and restoration
- [ ] Session persistence across page refresh
- [ ] All Ukrainian error messages
- [ ] Mobile responsiveness

## Bug Report Template

If issues found:

**Bug ID**: [Unique identifier]
**Priority**: [High/Medium/Low]
**Component**: [LoginPage/CommunityRules/ProfileSetupForm/etc]
**Test Case**: [Which test case failed]
**Steps to Reproduce**:
1. 
2. 
3. 

**Expected Behavior**:

**Actual Behavior**:

**Console Errors**:
```
[Paste console output]
```

**Environment**:
- Browser: 
- OS: 
- Screen size: 

**Additional Notes**:
