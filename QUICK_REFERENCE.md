# ⚡ Quick Reference Guide

Fast reference for common commands and operations.

## 🚀 Getting Started (30 seconds)

```bash
# 1. Install dependencies
npm install

# 2. Copy environment file
cp .env.example .env

# 3. Start development server
npm run dev
```

**That's it!** API running at http://localhost:5000

## 📝 NPM Scripts

```bash
# Development
npm run dev              # Start with hot reload
npm run build            # Build TypeScript
npm start                # Run production build

# Code Quality
npm run lint             # Check linting
npm run lint:fix         # Fix linting issues
npm run format           # Format code
npm run format:check     # Check formatting
npm run type-check       # TypeScript type check

# Docker
npm run docker:build     # Build Docker image
npm run docker:up        # Start containers
npm run docker:down      # Stop containers
npm run docker:logs      # View logs

# Git Hooks
npm run prepare          # Setup Husky
```

## 🐳 Docker Commands

```bash
# Quick Start
docker-compose up -d

# View Logs
docker-compose logs -f
docker-compose logs -f api    # API only
docker-compose logs -f mongo  # MongoDB only

# Stop Everything
docker-compose down

# Rebuild
docker-compose up -d --build

# Remove Volumes
docker-compose down -v

# Shell Access
docker exec -it boarding-house-api sh
docker exec -it boarding-house-mongo mongosh
```

## 🔧 Environment Variables (Essential)

```env
# Must Change
JWT_ACCESS_SECRET=your-secret-here
JWT_REFRESH_SECRET=your-secret-here
RESEND_API_KEY=re_your_api_key_here

# Common Configurations
NODE_ENV=development|production
PORT=5000
MONGODB_URI=mongodb://localhost:27017/boarding-house-db
FRONTEND_URL=http://localhost:3000
EMAIL_FROM=onboarding@resend.dev
```

## 📡 API Quick Test

```bash
# Health Check
curl http://localhost:5000/health

# Register User
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"Test123456","firstName":"Test","lastName":"User"}'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"Test123456"}' \
  -c cookies.txt

# Get Profile
curl http://localhost:5000/api/v1/auth/profile -b cookies.txt
```

## 🔍 Important URLs

```
API Root:        http://localhost:5000
Documentation:   http://localhost:5000/docs
Health Check:    http://localhost:5000/health
API Base:        http://localhost:5000/api/v1
```

## 🗄️ MongoDB Commands

```bash
# Connect to MongoDB
mongosh mongodb://localhost:27017/boarding-house-db

# Common Queries
db.users.find()                          # All users
db.users.findOne({email: "test@test.com"})  # Find by email
db.users.countDocuments()                # Count users
db.refreshtokens.find()                  # All tokens
db.verificationtokens.find()             # All verification tokens

# Clear Collections
db.users.deleteMany({})
db.refreshtokens.deleteMany({})
db.verificationtokens.deleteMany({})
```

## 🐛 Debugging

```bash
# Check if port is in use
lsof -ti:5000              # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill process on port
kill -9 $(lsof -ti:5000)   # macOS/Linux
taskkill /PID <PID> /F     # Windows

# Check MongoDB status
brew services list         # macOS
sudo systemctl status mongod  # Linux

# View application logs
npm run dev                # Shows logs in console
docker-compose logs -f     # Docker logs
```

## 🔐 Generate Secrets

```bash
# Generate JWT secrets (use these in .env)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or using OpenSSL
openssl rand -base64 32
```

## 📧 Email Testing

### Resend Setup (Quick)
1. Sign up: https://resend.com (free, no credit card)
2. Get API key: https://resend.com/api-keys
3. Add to `.env`:
   ```env
   RESEND_API_KEY=re_your_api_key_here
   EMAIL_FROM=onboarding@resend.dev
   ```
4. Check sent emails: https://resend.com/emails

## 🚨 Common Issues & Fixes

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### MongoDB Connection Failed
```bash
# Start MongoDB
brew services start mongodb-community  # macOS
sudo systemctl start mongod           # Linux
```

### Email Not Sending
```bash
# Check .env file
cat .env | grep RESEND

# Verify API key
# 1. Check key starts with 're_'
# 2. Verify key is active in Resend dashboard
# 3. Check Resend logs: https://resend.com/emails
```

### TypeScript Errors
```bash
# Clean rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Docker Issues
```bash
# Clean everything
docker-compose down -v
docker system prune -a
docker-compose up -d --build
```

## 📊 Project Structure (Quick View)

```
src/
├── config/       # Configuration files
├── controllers/  # Route handlers
├── services/     # Business logic
├── models/       # Database models
├── routes/       # API routes
├── middleware/   # Express middleware
├── utils/        # Helper functions
├── emails/       # Email templates
└── types/        # TypeScript types
```

## 🎯 Key Files

```
.env              # Environment variables
package.json      # Dependencies & scripts
tsconfig.json     # TypeScript config
swagger.yaml      # API documentation
docker-compose.yml # Docker configuration
src/index.ts      # Application entry
```

## 🔄 Git Workflow

```bash
# Initial setup
git init
git add .
git commit -m "Initial commit"

# Feature development
git checkout -b feature/my-feature
# Make changes
git add .
git commit -m "Add my feature"
git push origin feature/my-feature

# Pre-commit hooks run automatically
# (lint + format)
```

## 📦 Production Deployment

```bash
# 1. Build
npm run build

# 2. Set environment
export NODE_ENV=production

# 3. Start
npm start

# Or with PM2
pm2 start dist/index.js --name boarding-house-api
pm2 save
pm2 startup
```

## 🧪 Testing Checklist

- [ ] Health check responds
- [ ] Register new user
- [ ] Receive verification email
- [ ] Verify email with token
- [ ] Login with credentials
- [ ] Access protected route
- [ ] Refresh token works
- [ ] Logout clears cookies

## 📱 Postman Quick Setup

1. Import Swagger: http://localhost:5000/docs
2. Create environment
3. Set variables:
   - `baseUrl`: http://localhost:5000
   - `apiVersion`: v1
4. Test endpoints

## 🎨 Code Style

```bash
# Before commit (automatic)
npm run lint:fix
npm run format

# Manual check
npm run lint
npm run format:check
npm run type-check
```

## 🔗 Useful Links

- **Swagger UI**: http://localhost:5000/docs
- **MongoDB Compass**: mongodb://localhost:27017
- **Node.js Docs**: https://nodejs.org/docs
- **Express Docs**: https://expressjs.com
- **Mongoose Docs**: https://mongoosejs.com
- **TypeScript Docs**: https://www.typescriptlang.org/docs

## 💡 Pro Tips

1. **Use Docker** for consistent environment
2. **Check logs** when debugging
3. **Use Swagger UI** for testing
4. **Keep .env secure** - never commit
5. **Run type-check** before committing
6. **Use MongoDB Compass** for database inspection
7. **Enable auto-save** in your editor
8. **Use Postman collections** for complex testing

## 🆘 Need Help?

1. Check `SETUP.md` for detailed setup
2. Check `API_EXAMPLES.md` for API usage
3. Check `README.md` for full documentation
4. Check `PROJECT_SUMMARY.md` for overview
5. Check logs: `npm run docker:logs`
6. Check health: http://localhost:5000/health

## 📞 Quick Support

```bash
# Check versions
node --version
npm --version
docker --version
mongod --version

# Check running processes
ps aux | grep node
docker ps

# Check ports
lsof -i :5000
lsof -i :27017
```

---

**Keep this file handy for quick reference! 🚀**

