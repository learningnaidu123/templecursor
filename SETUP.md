# Temple App Setup Instructions

This guide will help you set up the complete Thayil Sree Shankaranarayan Temple App with backend, frontend, and admin dashboard.

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- React Native CLI or Expo CLI
- Git

## Project Structure

```
temple-app/
├── backend/           # Node.js API server
├── frontend/          # React Native mobile app
├── admin-dashboard/   # Next.js admin interface
└── docs/             # Documentation
```

## 1. Backend Setup

### Install Dependencies
```bash
cd backend
npm install
```

### Environment Configuration
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
- Set your MongoDB connection string
- Configure JWT secret
- Add Twilio credentials for SMS (optional)
- Set Cloudinary credentials for file uploads (optional)

### Database Setup
1. Start MongoDB service
2. Create database: `temple-app`
3. The app will automatically create collections on first run

### Start Backend Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The backend will be available at `http://localhost:5000`

## 2. Frontend Setup (React Native)

### Install Dependencies
```bash
cd frontend
npm install
```

### Environment Configuration
```bash
cp .env.example .env
```

Edit `.env` file:
- Set `API_BASE_URL` to your backend URL
- Configure other app settings as needed

### Start Development Server
```bash
# Using Expo
npm start

# Or using React Native CLI
npx react-native run-android
npx react-native run-ios
```

## 3. Admin Dashboard Setup

### Install Dependencies
```bash
cd admin-dashboard
npm install
```

### Start Development Server
```bash
npm run dev
```

The admin dashboard will be available at `http://localhost:3001`

## 4. Database Initialization

### Create Admin User
After starting the backend, create an admin user:

```bash
curl -X POST http://localhost:5000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "your-admin-phone"}'
```

Then verify OTP and update user role to 'admin' in MongoDB:

```javascript
// In MongoDB shell or MongoDB Compass
db.users.updateOne(
  { phoneNumber: "your-admin-phone" },
  { $set: { role: "admin" } }
)
```

## 5. Features Setup

### SMS Integration (Optional)
1. Sign up for Twilio account
2. Get Account SID and Auth Token
3. Add to backend `.env` file
4. Update SMS service in `backend/services/smsService.js`

### File Upload (Optional)
1. Sign up for Cloudinary account
2. Get Cloud Name, API Key, and Secret
3. Add to backend `.env` file
4. Update upload service in `backend/services/uploadService.js`

### Push Notifications (Optional)
1. Configure Expo push notifications
2. Update notification service in frontend
3. Add notification handling in app

## 6. Development Workflow

### Backend Development
```bash
cd backend
npm run dev  # Starts with nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm start    # Starts Expo development server
```

### Admin Dashboard Development
```bash
cd admin-dashboard
npm run dev  # Starts Next.js development server
```

## 7. Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 8. Production Deployment

### Backend Deployment
1. Set `NODE_ENV=production` in environment
2. Use PM2 or similar process manager
3. Set up reverse proxy (Nginx)
4. Configure SSL certificates

### Frontend Deployment
1. Build for production:
   ```bash
   cd frontend
   expo build:android
   expo build:ios
   ```
2. Upload to app stores or distribute APK/IPA

### Admin Dashboard Deployment
1. Build for production:
   ```bash
   cd admin-dashboard
   npm run build
   npm start
   ```
2. Deploy to Vercel, Netlify, or your preferred hosting

## 9. Monitoring and Maintenance

### Logs
- Backend logs: Check console output or log files
- Frontend logs: Use React Native Debugger or Expo logs
- Admin dashboard: Check browser console and server logs

### Database Maintenance
- Regular backups
- Index optimization
- Data cleanup

### Security
- Regular dependency updates
- JWT secret rotation
- API rate limiting
- Input validation

## 10. Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check if MongoDB is running
   - Verify connection string in `.env`
   - Check network connectivity

2. **JWT Token Issues**
   - Verify JWT_SECRET is set
   - Check token expiration
   - Clear stored tokens and re-login

3. **File Upload Issues**
   - Check Cloudinary credentials
   - Verify file size limits
   - Check network connectivity

4. **SMS Not Working**
   - Verify Twilio credentials
   - Check phone number format
   - Verify account balance

### Getting Help

1. Check the logs for error messages
2. Verify all environment variables are set
3. Ensure all services are running
4. Check network connectivity between services

## 11. Additional Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Node.js Documentation](https://nodejs.org/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Next.js Documentation](https://nextjs.org/docs)

## Support

For technical support or questions, please contact the development team or create an issue in the project repository.