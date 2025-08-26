# Temple App Architecture Documentation

## Overview

The Thayil Sree Shankaranarayan Temple App is a comprehensive mobile application designed to serve the temple community with features for spiritual practice tracking, community engagement, and family tree management.

## System Architecture

### High-Level Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Mobile App    │    │   Admin Web     │    │   External      │
│  (React Native) │    │   Dashboard     │    │   Services      │
└─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘
          │                      │                      │
          └──────────────────────┼──────────────────────┘
                                 │
                    ┌─────────────┴─────────────┐
                    │      Backend API          │
                    │     (Node.js/Express)     │
                    └─────────────┬─────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │      Database             │
                    │      (MongoDB)            │
                    └───────────────────────────┘
```

## Technology Stack

### Frontend (Mobile App)
- **Framework**: React Native with Expo
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation
- **UI Components**: React Native Paper, Custom Components
- **Storage**: AsyncStorage
- **HTTP Client**: Axios
- **Image Handling**: Expo Image Picker, React Native Fast Image
- **Charts**: React Native Chart Kit
- **Calendar**: React Native Calendars

### Backend (API Server)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer + Cloudinary
- **SMS Service**: Twilio
- **Validation**: Express Validator
- **Security**: Helmet, CORS, Rate Limiting
- **Real-time**: Socket.io (for future features)

### Admin Dashboard
- **Framework**: Next.js
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **State Management**: React Query
- **Forms**: React Hook Form
- **UI Components**: Lucide React Icons

### Database
- **Primary Database**: MongoDB
- **Caching**: Redis (optional)
- **File Storage**: Cloudinary

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  phoneNumber: String (unique),
  firstName: String,
  lastName: String,
  email: String (optional),
  profilePicture: String,
  isVerified: Boolean,
  role: String (enum: ['user', 'admin', 'moderator']),
  skills: [String],
  hobbies: [String],
  bio: String,
  dateOfBirth: Date,
  gender: String,
  address: {
    street: String,
    city: String,
    state: String,
    pincode: String
  },
  preferences: {
    notifications: {
      push: Boolean,
      email: Boolean,
      sms: Boolean
    },
    privacy: {
      profileVisibility: String,
      showPhoneNumber: Boolean
    }
  },
  stats: {
    totalPosts: Number,
    totalLikes: Number,
    totalComments: Number,
    meditationRounds: Number,
    sevasCompleted: Number
  },
  isActive: Boolean,
  lastSeen: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Feed Collection
```javascript
{
  _id: ObjectId,
  author: ObjectId (ref: User),
  content: String,
  media: [{
    type: String (enum: ['image', 'video']),
    url: String,
    thumbnail: String,
    duration: Number
  }],
  likes: [{
    user: ObjectId (ref: User),
    createdAt: Date
  }],
  comments: [{
    user: ObjectId (ref: User),
    content: String,
    likes: [{
      user: ObjectId (ref: User),
      createdAt: Date
    }],
    createdAt: Date
  }],
  shares: [{
    user: ObjectId (ref: User),
    platform: String,
    createdAt: Date
  }],
  saves: [{
    user: ObjectId (ref: User),
    createdAt: Date
  }],
  tags: [String],
  category: String,
  isPublic: Boolean,
  isApproved: Boolean,
  isDeleted: Boolean,
  viewCount: Number,
  location: {
    type: String,
    coordinates: [Number]
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Sadhana Collection
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  date: Date,
  meditationRounds: Number,
  duration: Number,
  practiceType: String,
  notes: String,
  mood: String,
  location: String,
  isCompleted: Boolean,
  streak: {
    current: Number,
    longest: Number
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Family Tree Collection
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  familyName: String,
  members: [{
    name: String,
    relationship: String,
    gender: String,
    dateOfBirth: Date,
    dateOfDeath: Date,
    isAlive: Boolean,
    photo: String,
    phoneNumber: String,
    email: String,
    address: Object,
    occupation: String,
    education: String,
    interests: [String],
    spiritualPractices: [String],
    notes: String,
    customFields: Mixed
  }],
  relationships: [{
    from: String,
    to: String,
    relationshipType: String
  }],
  privacy: {
    visibility: String,
    allowSearch: Boolean
  },
  settings: {
    showPhotos: Boolean,
    showContactInfo: Boolean,
    showDates: Boolean
  },
  isComplete: Boolean,
  lastUpdated: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to phone number
- `POST /api/auth/verify-otp` - Verify OTP and login/register
- `POST /api/auth/complete-profile` - Complete user profile
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh-token` - Refresh JWT token

### Users
- `GET /api/users` - Get users (with pagination/filtering)
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/profile-picture` - Upload profile picture
- `POST /api/users/:id/follow` - Follow user
- `DELETE /api/users/:id/follow` - Unfollow user

### Feeds
- `GET /api/feeds` - Get feed posts
- `POST /api/feeds` - Create new post
- `POST /api/feeds/:id/like` - Like post
- `DELETE /api/feeds/:id/like` - Unlike post
- `POST /api/feeds/:id/comments` - Add comment
- `DELETE /api/feeds/:id/comments/:commentId` - Delete comment
- `POST /api/feeds/:id/share` - Share post
- `POST /api/feeds/:id/save` - Save post
- `DELETE /api/feeds/:id/save` - Unsave post
- `GET /api/feeds/saved` - Get saved posts
- `DELETE /api/feeds/:id` - Delete post

### Sadhana
- `GET /api/sadhana/today` - Get today's sadhana
- `POST /api/sadhana` - Update sadhana
- `GET /api/sadhana/history` - Get sadhana history
- `GET /api/sadhana/stats` - Get sadhana statistics
- `GET /api/sadhana/muhurtas` - Get muhurtas for date

### Family Tree
- `GET /api/family-tree` - Get user's family tree
- `POST /api/family-tree` - Create family tree
- `POST /api/family-tree/members` - Add family member
- `PUT /api/family-tree/members/:name` - Update family member
- `DELETE /api/family-tree/members/:name` - Remove family member
- `POST /api/family-tree/relationships` - Add relationship
- `PUT /api/family-tree/privacy` - Update privacy settings

### Events
- `GET /api/events` - Get events
- `GET /api/events/:id` - Get specific event
- `POST /api/events` - Create event (admin only)
- `PUT /api/events/:id` - Update event (admin only)
- `DELETE /api/events/:id` - Delete event (admin only)
- `POST /api/events/:id/register` - Register for event
- `DELETE /api/events/:id/register` - Unregister from event

### Sevas
- `GET /api/sevas` - Get available sevas
- `POST /api/sevas/book` - Book seva
- `GET /api/sevas/my-sevas` - Get user's booked sevas
- `DELETE /api/sevas/:id` - Cancel seva

### Admin
- `GET /api/admin/users` - Get all users (admin only)
- `PUT /api/admin/users/:id/role` - Update user role (admin only)
- `PUT /api/admin/users/:id/deactivate` - Deactivate user (admin only)
- `PUT /api/admin/users/:id/activate` - Activate user (admin only)
- `GET /api/admin/feeds` - Get all feed posts (admin only)
- `PUT /api/admin/feeds/:id/approve` - Approve post (admin only)
- `PUT /api/admin/feeds/:id/reject` - Reject post (admin only)
- `DELETE /api/admin/feeds/:id` - Delete post (admin only)
- `GET /api/admin/analytics` - Get analytics (admin only)

## Security Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (user, moderator, admin)
- Token refresh mechanism
- Secure password hashing (bcrypt)

### Data Protection
- Input validation and sanitization
- SQL injection prevention (MongoDB)
- XSS protection
- CSRF protection
- Rate limiting
- Request size limiting

### API Security
- CORS configuration
- Helmet.js for security headers
- Request validation
- Error handling without sensitive data exposure

## Performance Optimization

### Database Optimization
- Indexed fields for common queries
- Aggregation pipelines for complex queries
- Connection pooling
- Query optimization

### Frontend Optimization
- Image optimization and caching
- Lazy loading for components
- Redux state normalization
- AsyncStorage for offline data

### API Optimization
- Response compression
- Caching headers
- Pagination for large datasets
- Efficient database queries

## Scalability Considerations

### Horizontal Scaling
- Stateless API design
- Database sharding ready
- Load balancer compatible
- Microservices architecture ready

### Vertical Scaling
- Connection pooling
- Memory optimization
- CPU optimization
- Database optimization

## Monitoring & Logging

### Application Monitoring
- Error tracking and reporting
- Performance monitoring
- User activity tracking
- API usage analytics

### Database Monitoring
- Query performance monitoring
- Connection monitoring
- Storage monitoring
- Backup monitoring

## Deployment Architecture

### Development Environment
- Local MongoDB instance
- Development API server
- Expo development server
- Local admin dashboard

### Production Environment
- Cloud-hosted MongoDB (Atlas)
- Load-balanced API servers
- CDN for static assets
- Cloud storage for files
- SSL/TLS encryption
- Automated backups

## Future Enhancements

### Planned Features
- Real-time notifications
- Video calling for community
- Advanced analytics
- Multi-language support
- Offline mode
- Push notifications
- Integration with external Hindu calendar APIs

### Technical Improvements
- GraphQL API
- Microservices architecture
- Event-driven architecture
- Advanced caching strategies
- Machine learning integration
- Advanced search functionality

## Maintenance & Support

### Regular Maintenance
- Dependency updates
- Security patches
- Database optimization
- Performance monitoring
- Backup verification

### Support Structure
- User support system
- Admin support tools
- Documentation updates
- Training materials
- Community guidelines