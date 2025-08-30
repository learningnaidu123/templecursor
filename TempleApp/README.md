# Thayil Sree Shankaranarayan Temple App

A comprehensive React Native mobile application for the Thayil Sree Shankaranarayan Temple community in Kerala, India.

## 🏛️ About

This app serves as a digital platform for temple devotees to:
- Track their daily spiritual practices (Sadhana)
- Connect with the temple community through social feeds
- Book temple services (Sevas)
- Stay updated with temple events
- Manage family connections
- Access Hindu calendar and auspicious timings (Muhurtas)

## ✨ Features

### 🏠 Home
- Welcome banner with temple information
- Quick access to key features
- Upcoming events showcase
- Community stars recognition
- Available sevas overview

### 🧘‍♀️ Sadhana Tracker
- Daily meditation round tracking
- Progress visualization with streaks
- Weekly progress charts
- Today's muhurtas widget
- Hindu calendar integration
- Spiritual practice tips

### 📱 Community Feeds
- Social media-like community posts
- Text, image, and video support
- Like, comment, share, and save functionality
- User following system
- Post creation with tags
- Community engagement features

### 👨‍👩‍👧‍👦 Family Tree
- Interactive family tree creation
- Step-by-step onboarding process
- Family member management
- Relationship tracking
- Privacy controls
- Form and tree view modes

### ⚙️ Settings & Profile
- Comprehensive user profile management
- Personal information editing
- Skills and hobbies tracking
- Notification preferences
- Privacy and security settings
- App customization options

### 📅 Events & Sevas
- Temple events discovery and registration
- Seva booking and management
- Event categories and filtering
- Participant tracking
- Booking confirmations

## 🛠️ Technical Stack

- **Framework**: React Native CLI (0.72.7)
- **Language**: TypeScript
- **Navigation**: React Navigation v6
- **UI Components**: React Native Paper
- **Icons**: React Native Vector Icons
- **State Management**: React Hooks
- **HTTP Client**: Axios
- **Date Handling**: Moment.js
- **Storage**: AsyncStorage
- **Compatibility**: Node.js 18+

## 📱 Platform Support

- ✅ Android (Primary)
- ✅ iOS (Secondary)
- 🔄 Web (Future consideration)

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TempleApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS specific setup** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Start Metro bundler**
   ```bash
   npx react-native start
   ```

5. **Run the app**

   **Android:**
   ```bash
   npx react-native run-android
   ```

   **iOS:**
   ```bash
   npx react-native run-ios
   ```

## 🏗️ Project Structure

```
TempleApp/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # App screens
│   ├── navigation/         # Navigation configuration
│   ├── services/           # API and external services
│   ├── utils/              # Utility functions
│   ├── assets/             # Images, icons, and static files
│   ├── types/              # TypeScript type definitions
│   ├── hooks/              # Custom React hooks
│   └── store/              # State management (future)
├── android/                # Android-specific files
├── ios/                    # iOS-specific files
├── App.tsx                 # Main app component
└── package.json            # Dependencies and scripts
```

## 🎨 Design System

### Color Palette
- **Primary**: Saddle Brown (#8B4513) - Traditional temple color
- **Secondary**: Goldenrod (#DAA520) - Auspicious color
- **Tertiary**: Peru (#CD853F) - Warm brown
- **Background**: Cornsilk (#FFF8DC) - Light cream
- **Surface**: White (#FFFFFF)
- **Success**: Green (#4CAF50)
- **Warning**: Orange (#FF9800)
- **Error**: Red (#B00020)

### Typography
- **Display**: Large headings and titles
- **Headline**: Section headers
- **Title**: Card titles and important text
- **Body**: Main content text
- **Label**: Form labels and small text

## 🔌 API Integration

The app is designed to integrate with the existing temple backend API:

- **Base URL**: Configurable backend endpoint
- **Authentication**: JWT-based authentication
- **Endpoints**: 
  - `/api/auth/*` - Authentication
  - `/api/users/*` - User management
  - `/api/feeds/*` - Community posts
  - `/api/sadhana/*` - Spiritual practice tracking
  - `/api/family-tree/*` - Family tree management
  - `/api/events/*` - Temple events
  - `/api/sevas/*` - Temple services

## 📱 Screen Navigation

```
App Navigator
├── Home Stack
│   ├── Home Screen
│   ├── Events Screen
│   └── Sevas Screen
├── Sadhana Stack
│   ├── Sadhana Screen
│   └── Hindu Calendar Screen
├── Feeds Stack
│   ├── Feeds Screen
│   ├── Create Post Screen
│   └── Post Detail Screen
├── Family Tree Stack
│   └── Family Tree Screen
└── Settings Stack
    ├── Settings Screen
    ├── Profile Screen
    ├── Saved Posts Screen
    ├── Notifications Screen
    └── Feedback Screen
```

## 🔒 Security Features

- JWT token management
- Secure storage for sensitive data
- Input validation and sanitization
- Privacy controls for user data
- Secure API communication

## 📊 Performance Optimization

- Lazy loading for components
- Image optimization
- Efficient navigation
- Memory management
- Background task handling

## 🧪 Testing

- Unit tests with Jest
- Component testing with React Native Testing Library
- Integration testing setup
- E2E testing with Detox (future)

## 📦 Build & Deployment

### Android
```bash
cd android
./gradlew assembleRelease
```

### iOS
```bash
cd ios
xcodebuild -workspace TempleApp.xcworkspace -scheme TempleApp -configuration Release
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Thayil Sree Shankaranarayan Temple community
- React Native community
- Open source contributors

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- [ ] Real-time notifications
- [ ] Video calling for community
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Offline mode
- [ ] Push notifications
- [ ] Integration with external Hindu calendar APIs
- [ ] Machine learning for personalized recommendations
- [ ] Advanced search functionality
- [ ] Social media integration

---

**Built with ❤️ for the Thayil Sree Shankaranarayan Temple community**
