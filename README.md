# goyda.men - Gay Dating PWA for Ukraine

🏳️‍🌈 A modern Progressive Web App for gay dating in Ukraine, built with React, TypeScript, and Material-UI.

## 🚀 Project Status

**Registration System Implementation: 42% Complete**

✅ **Completed:**
- Infrastructure & dependencies
- Complete database schema with OAuth support
- User ID generation system
- Login page with 5 OAuth providers (simulated)
- Community rules agreement page
- All Ukrainian cities list
- Registration constants and validation rules

🔄 **In Progress:**
- 5-step profile setup form
- Photo upload with ImgBB integration
- NSFW.js content classification
- Form validation with Yup

📅 **Planned:**
- Search and filtering
- Chat system
- Posts feed
- User profiles

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Material-UI** - Component library
- **React Hook Form** - Form state management
- **Yup** - Validation schemas
- **NSFW.js** - Image classification
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Better-SQLite3** - Database
- **Railway** - Hosting (planned)

### Services
- **ImgBB** - Image hosting
- **WebRTC** - Video/audio calls (planned)

## 💾 Database Schema

The User table includes:
- OAuth authentication (5 providers)
- Profile information (name, age, location)
- Physical attributes (height, weight, role, body type)
- Preferences (goals, interests, about)
- Photos with NSFW classification tags
- Social media links
- Timestamps and metadata

See `services/database.ts` for complete schema.

## 📝 Registration Flow

```
1. Login Page → Select OAuth Provider (Google/Facebook/X/Telegram/Discord)
2. Community Rules → Read and accept platform rules
3. Profile Setup (5 steps):
   - Step 1: Basic Info (name, birthdate, city)
   - Step 2: Physical (height, weight, role)
   - Step 3: Preferences (goals, about me)
   - Step 4: Photos (upload, compress, classify)
   - Step 5: Review & Submit
4. Main Application → Access full features
```

## 📁 Project Structure

```
goyda/
├── components/          # React components
│   ├── LoginPage.tsx     # OAuth provider selection
│   ├── CommunityRules.tsx # Rules agreement
│   ├── BottomNav.tsx     # Bottom navigation
│   ├── icons.tsx         # Icon components
│   └── ...
├── services/          # Backend services
│   ├── database.ts       # SQLite database operations
│   ├── api.ts            # API client
│   └── imageUpload.ts    # ImgBB integration
├── constants/         # Configuration
│   ├── registration.ts   # Registration constants
│   └── ukrainianCities.ts # Cities list
├── utils/             # Utilities
│   └── userIdGenerator.ts # User ID generation
├── types.ts           # TypeScript types
├── constants.ts       # App constants
├── App.tsx            # Main app component
├── goyda.db           # SQLite database
├── IMPLEMENTATION_SUMMARY.md  # Progress documentation
├── NEXT_STEPS.md      # Implementation guide
└── README.md          # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd goyda

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Environment Variables

Create a `.env` file:

```env
VITE_IMGBB_API_KEY=fa4f01b7aa9bf5e94bfc3a4b30d94f0f
```

## 📚 Documentation

- **IMPLEMENTATION_SUMMARY.md** - Completed work details
- **NEXT_STEPS.md** - Step-by-step implementation guide
- **Звісно.docx** - Complete technical specification (Ukrainian)

## 🔑 Key Features (Planned)

### MVP Features
- ✅ OAuth registration (5 providers)
- ✅ Community rules agreement
- 🔄 Complete profile setup
- ☐ User search with filters
- ☐ Like/favorite system
- ☐ Chat messaging
- ☐ Posts feed
- ☐ Photo galleries (public & private)

### Advanced Features
- ☐ Voice/video calls
- ☐ Group audio/video rooms
- ☐ Events system
- ☐ "Right Now" status
- ☐ Traveler status
- ☐ NSFW content filtering

## 🎨 Design System

### Colors
- **Primary:** #FF6B9D (Pink)
- **Secondary:** #C44569 (Dark Pink)
- **Success:** #4CAF50 (Green)
- **Error:** #F44336 (Red)

### Themes
- Light theme (default)
- Dark theme
- Custom color schemes (planned)

### Typography
- Font: System fonts (Roboto for Material Design)
- All text in Ukrainian

## 🛡️ Security & Privacy

- **Age Verification:** 18+ enforced
- **OAuth Only:** No passwords stored
- **Data Privacy:** Users control their data
- **Auto-Cleanup:** Inactive accounts deleted after 1 year
- **Content Moderation:** NSFW.js automatic classification
- **Community Moderation:** User-driven report system

## 🌐 Language

**Interface Language:** Ukrainian only (no language switcher)

All UI text, error messages, and content are in Ukrainian.

## 📝 License

Proprietary - All rights reserved

## 👥 Contributing

### For Developers Continuing This Project:

1. **Read the documentation:**
   - Start with NEXT_STEPS.md
   - Review IMPLEMENTATION_SUMMARY.md
   - Check the technical specification

2. **Understand the completed work:**
   - Database schema is ready
   - All constants defined
   - Login and rules components complete
   - Type system fully defined

3. **Focus on next priorities:**
   - ProfileSetupForm component (5 steps)
   - Photo upload with compression
   - NSFW.js integration
   - Form validation

4. **Follow the specification:**
   - Phased development approach
   - Complete each feature before moving to next
   - Test thoroughly after each component

### Development Guidelines

- ✅ Use TypeScript strictly
- ✅ Follow Material-UI patterns
- ✅ All text in Ukrainian
- ✅ Test on mobile and desktop
- ✅ Commit after each completed feature
- ❌ Don't start new features before finishing current ones
- ❌ Don't skip validation and error handling
- ❌ Don't ignore the specification

## 📞 Support

For technical questions:
1. Review existing documentation
2. Check code comments
3. Refer to Material-UI docs
4. Test in development environment

## 🎯 Roadmap

### Phase 1: MVP (Current)
- [x] Infrastructure setup
- [x] Database schema
- [x] Login & OAuth simulation
- [x] Community rules
- [ ] Profile setup form
- [ ] Photo upload
- [ ] User search
- [ ] Basic chat
- [ ] Posts feed

### Phase 2: Core Features
- [ ] Real OAuth integration
- [ ] Advanced search filters
- [ ] Like/favorite system
- [ ] Activity feed
- [ ] Notifications

### Phase 3: Premium Features
- [ ] Voice/video calls
- [ ] Group rooms
- [ ] Events system
- [ ] Premium features

## 💡 Tips for Development

### Testing OAuth Flow
Currently using simulated OAuth. To test:
1. Click any provider on login page
2. Wait 800ms for simulation
3. See community rules
4. Accept and proceed to profile setup

### Database Inspection
Use SQLite browser or:
```bash
node debug-db.cjs
```

### Photo Upload Testing
- Max file size: 10MB
- Supported: JPG, PNG, WEBP
- Auto-compression to 720p
- NSFW classification runs client-side

---

**Built with ❤️ in Ukraine** 🇺🇦
