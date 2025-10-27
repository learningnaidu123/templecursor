# Temple App Setup Instructions

This guide will help you set up the complete Thayil Sree Shankaranarayan Temple App with backend, frontend, and admin dashboard using PostgreSQL database.

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- React Native CLI or Expo CLI
- Git

## Project Structure

```
temple-app/
├── backend/           # Node.js API server with Sequelize ORM
├── frontend/          # React Native mobile app
├── admin-dashboard/   # Next.js admin interface
└── docs/             # Documentation
```

## 1. Database Setup (PostgreSQL)

### Install PostgreSQL
- **Ubuntu/Debian:**
  ```bash
  sudo apt update
  sudo apt install postgresql postgresql-contrib
  ```

- **macOS:**
  ```bash
  brew install postgresql
  brew services start postgresql
  ```

- **Windows:** Download from [PostgreSQL official website](https://www.postgresql.org/download/windows/)

### Create Database and User
```bash
# Connect to PostgreSQL as superuser
sudo -u postgres psql

# Create database
CREATE DATABASE temple_app;

# Create user (optional, you can use postgres user)
CREATE USER temple_user WITH PASSWORD 'your_password';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE temple_app TO temple_user;

# Exit PostgreSQL
\q
```

## 2. Backend Setup

### Install Dependencies
```bash
cd backend
npm install
```

### Environment Configuration
```bash
cp .env.example .env
```

Edit `.env` file with your PostgreSQL configuration:
```env
# Database Configuration (PostgreSQL)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=temple_app
DB_USER=postgres  # or your custom user
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Other configurations...
```

### Database Migration
The app will automatically create tables on first run, but you can also run migrations manually:

```bash
# Create tables and seed data
npm run db:reset

# Or run migrations only
npm run db:migrate

# Seed data only
npm run db:seed
```

### Start Backend Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The backend will be available at `http://localhost:5000`

## 3. Frontend Setup (React Native)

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

## 4. Admin Dashboard Setup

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

## 5. Database Initialization

### Create Admin User
After starting the backend, create an admin user:

```bash
curl -X POST http://localhost:5000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "your-admin-phone"}'
```

Then verify OTP and update user role to 'admin' in PostgreSQL:

```sql
-- Connect to PostgreSQL
psql -d temple_app -U postgres

-- Update user role to admin
UPDATE users SET role = 'admin' WHERE phone_number = 'your-admin-phone';

-- Exit
\q
```

## 6. Database Schema Overview

The app uses the following PostgreSQL tables:

### Core Tables
- `users` - User accounts and profiles
- `feeds` - Social media posts
- `feed_likes` - Post likes
- `feed_comments` - Post comments
- `feed_shares` - Post shares
- `feed_saves` - Saved posts
- `sadhana` - Meditation tracking
- `family_trees` - Family tree metadata
- `family_members` - Individual family members
- `family_relationships` - Family relationships
- `events` - Temple events
- `sevas` - Religious services
- `user_sevas` - User seva bookings
- `user_follows` - User following system

### Key Features
- **JSONB fields** for flexible data storage (skills, hobbies, preferences, etc.)
- **Foreign key constraints** for data integrity
- **Indexes** for optimal query performance
- **ENUM types** for constrained values
- **Timestamps** for audit trails

## 7. Features Setup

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

## 8. Development Workflow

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

### Database Management
```bash
# View database in pgAdmin or use psql
psql -d temple_app -U postgres

# Reset database (development only)
npm run db:reset

# Run migrations
npm run db:migrate

# Seed data
npm run db:seed
```

## 9. Testing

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

## 10. Production Deployment

### Backend Deployment
1. Set `NODE_ENV=production` in environment
2. Use PM2 or similar process manager
3. Set up reverse proxy (Nginx)
4. Configure SSL certificates
5. Set up PostgreSQL production instance

### Database Production Setup
```bash
# Create production database
CREATE DATABASE temple_app_prod;

# Set up connection pooling (recommended)
# Use pgBouncer or similar

# Regular backups
pg_dump temple_app_prod > backup.sql

# Restore from backup
psql temple_app_prod < backup.sql
```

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

## 11. Monitoring and Maintenance

### Database Monitoring
- **Query Performance:** Use `EXPLAIN ANALYZE` for slow queries
- **Connection Monitoring:** Check active connections
- **Storage Monitoring:** Monitor table sizes and growth
- **Backup Monitoring:** Verify backup integrity

### PostgreSQL Maintenance
```sql
-- Analyze tables for query optimization
ANALYZE;

-- Vacuum tables to reclaim space
VACUUM;

-- Full vacuum with analyze
VACUUM ANALYZE;

-- Check table sizes
SELECT 
    schemaname,
    tablename,
    attname,
    n_distinct,
    correlation
FROM pg_stats
WHERE schemaname = 'public';
```

### Logs
- Backend logs: Check console output or log files
- Frontend logs: Use React Native Debugger or Expo logs
- Admin dashboard: Check browser console and server logs
- Database logs: Check PostgreSQL logs

### Security
- Regular dependency updates
- JWT secret rotation
- API rate limiting
- Input validation
- SQL injection prevention (Sequelize handles this)
- Database user permissions

## 12. Troubleshooting

### Common Issues

1. **PostgreSQL Connection Error**
   - Check if PostgreSQL is running: `sudo systemctl status postgresql`
   - Verify connection string in `.env`
   - Check network connectivity
   - Verify user permissions

2. **Database Migration Issues**
   - Check PostgreSQL version compatibility
   - Verify database user has CREATE privileges
   - Check for existing tables that might conflict

3. **JWT Token Issues**
   - Verify JWT_SECRET is set
   - Check token expiration
   - Clear stored tokens and re-login

4. **File Upload Issues**
   - Check Cloudinary credentials
   - Verify file size limits
   - Check network connectivity

5. **SMS Not Working**
   - Verify Twilio credentials
   - Check phone number format
   - Verify account balance

### Database Queries for Debugging
```sql
-- Check user count
SELECT COUNT(*) FROM users;

-- Check recent posts
SELECT * FROM feeds ORDER BY created_at DESC LIMIT 10;

-- Check user activity
SELECT 
    u.first_name,
    u.last_name,
    COUNT(f.id) as post_count,
    u.last_seen
FROM users u
LEFT JOIN feeds f ON u.id = f.author_id
GROUP BY u.id, u.first_name, u.last_name, u.last_seen
ORDER BY u.last_seen DESC;
```

### Getting Help

1. Check the logs for error messages
2. Verify all environment variables are set
3. Ensure all services are running
4. Check network connectivity between services
5. Verify database permissions and connectivity

## 13. Additional Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Node.js Documentation](https://nodejs.org/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Sequelize Documentation](https://sequelize.org/)
- [Next.js Documentation](https://nextjs.org/docs)

## Support

For technical support or questions, please contact the development team or create an issue in the project repository.