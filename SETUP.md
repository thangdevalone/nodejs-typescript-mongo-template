# 🚀 Complete Setup Guide

This guide will walk you through setting up the Boarding House Management System API from scratch.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development-setup)
3. [Docker Setup](#docker-setup)
4. [Email Configuration](#email-configuration)
5. [Testing the API](#testing-the-api)
6. [Troubleshooting](#troubleshooting)

## Prerequisites

### Required Software

1. **Node.js** (v20 or higher)
   ```bash
   # Check version
   node --version
   
   # Download from: https://nodejs.org/
   ```

2. **npm** (v10 or higher)
   ```bash
   # Check version
   npm --version
   ```

3. **MongoDB** (v7.0 or higher) - Optional if using Docker
   ```bash
   # Check version
   mongod --version
   
   # Download from: https://www.mongodb.com/try/download/community
   ```

4. **Docker & Docker Compose** - Optional but recommended
   ```bash
   # Check versions
   docker --version
   docker-compose --version
   
   # Download from: https://www.docker.com/get-started
   ```

5. **Git**
   ```bash
   # Check version
   git --version
   ```

## Local Development Setup

### Step 1: Clone and Install

```bash
# Navigate to your projects directory
cd ~/projects

# Clone the repository
git clone <your-repository-url>
cd Multi-Owner-Boarding-House-Management-System-API

# Install dependencies
npm install
```

### Step 2: Configure Environment Variables

```bash
# Copy the example environment file
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
# Server Configuration
NODE_ENV=development
PORT=5000
API_VERSION=v1

# Database - Use local MongoDB
MONGODB_URI=mongodb://localhost:27017/boarding-house-db

# JWT Configuration - CHANGE THESE IN PRODUCTION!
JWT_ACCESS_SECRET=your-super-secret-access-token-key-change-this-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-token-key-change-this-in-production
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# Email Configuration (See Email Configuration section below)
RESEND_API_KEY=re_your_resend_api_key_here
EMAIL_FROM=noreply@boardinghouse.com
EMAIL_FROM_NAME=Boarding House Management

# Frontend URL
FRONTEND_URL=http://localhost:3000

# CORS
CORS_ORIGIN=http://localhost:3000
```

### Step 3: Start MongoDB

**Option A: Local MongoDB**
```bash
# Start MongoDB service
# On macOS with Homebrew:
brew services start mongodb-community

# On Linux:
sudo systemctl start mongod

# On Windows:
# Start MongoDB from Services or run:
net start MongoDB
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### Step 4: Setup Husky (Git Hooks)

```bash
# Initialize Husky
npm run prepare
```

### Step 5: Start Development Server

```bash
# Start the server with hot reload
npm run dev
```

You should see:
```
🚀 Server running on port 5000
📝 Environment: development
📚 API Documentation: http://localhost:5000/docs
🏥 Health Check: http://localhost:5000/health
```

### Step 6: Verify Installation

Open your browser and visit:
- **API Root**: http://localhost:5000
- **API Docs**: http://localhost:5000/docs
- **Health Check**: http://localhost:5000/health

## Docker Setup

### Step 1: Ensure Docker is Running

```bash
# Check Docker status
docker ps
```

### Step 2: Configure Environment for Docker

Edit `.env` and update the MongoDB URI:

```env
# Use Docker MongoDB service
MONGODB_URI=mongodb://mongo:27017/boarding-house-db
```

### Step 3: Build and Start Containers

```bash
# Build and start all services
npm run docker:up

# Or manually:
docker-compose up -d --build
```

### Step 4: View Logs

```bash
# View all logs
npm run docker:logs

# Or manually:
docker-compose logs -f
```

### Step 5: Verify Containers

```bash
# Check running containers
docker ps

# You should see:
# - boarding-house-api
# - boarding-house-mongo
```

### Step 6: Access the API

The API will be available at:
- **API**: http://localhost:5000
- **Documentation**: http://localhost:5000/docs
- **Health Check**: http://localhost:5000/health

### Stop Docker Containers

```bash
# Stop all services
npm run docker:down

# Or manually:
docker-compose down
```

## Email Configuration

### Using Resend (Recommended)

Resend is a modern email API service that provides excellent deliverability and is much simpler to configure than traditional SMTP.

1. **Create a Resend Account**
   - Sign up at: https://resend.com
   - Free tier includes 100 emails/day (perfect for development)
   - No credit card required for free tier

2. **Get Your API Key**
   - After signing up, go to: https://resend.com/api-keys
   - Click "Create API Key"
   - Give it a name (e.g., "Development")
   - Copy the API key (it starts with `re_`)
   - **Important:** Save this key securely, you won't be able to see it again

3. **Configure Domain (Optional for Development)**
   - For production: Go to https://resend.com/domains
   - Add your domain and verify DNS records
   - For development: You can use `onboarding@resend.dev` without verification

4. **Update .env**
   ```env
   RESEND_API_KEY=re_your_actual_api_key_here
   EMAIL_FROM=onboarding@resend.dev
   EMAIL_FROM_NAME=Boarding House Management
   ```

   **For Production with Your Domain:**
   ```env
   RESEND_API_KEY=re_your_actual_api_key_here
   EMAIL_FROM=noreply@yourdomain.com
   EMAIL_FROM_NAME=Boarding House Management
   ```

5. **Test the Configuration**
   - Start your server: `npm run dev`
   - Register a new user
   - Check your email inbox for the verification email
   - Check Resend dashboard for email logs: https://resend.com/emails

### Why Resend?

- ✅ **Simple Setup** - Just an API key, no SMTP configuration
- ✅ **Better Deliverability** - Built on AWS SES infrastructure
- ✅ **Developer Friendly** - Great documentation and dashboard
- ✅ **Free Tier** - 100 emails/day for free
- ✅ **Email Logs** - Track all sent emails in the dashboard
- ✅ **No Credit Card** - Free tier doesn't require payment info

## Testing the API

### Using Swagger UI

1. Open http://localhost:5000/docs
2. Try the endpoints interactively
3. View request/response examples

### Using cURL

**Register a User:**
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

**Verify Email:**
```bash
curl -X POST http://localhost:5000/api/v1/auth/verify-email \
  -H "Content-Type: application/json" \
  -d '{
    "token": "your-verification-token-from-email"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123"
  }' \
  -c cookies.txt
```

**Get Profile (with cookies):**
```bash
curl -X GET http://localhost:5000/api/v1/auth/profile \
  -b cookies.txt
```

### Using Postman

1. Import the Swagger file: http://localhost:5000/docs
2. Create a new environment
3. Test the endpoints

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongoServerError: Authentication failed"**
```bash
# Solution: Check MongoDB URI in .env
# For local MongoDB without auth:
MONGODB_URI=mongodb://localhost:27017/boarding-house-db
```

**Error: "MongooseServerSelectionError: connect ECONNREFUSED"**
```bash
# Solution: Ensure MongoDB is running
# Check status:
brew services list  # macOS
sudo systemctl status mongod  # Linux
```

### Email Issues

**Error: "Failed to send email"**
```bash
# Solution: Verify Resend API configuration
# 1. Check RESEND_API_KEY in .env (should start with 're_')
# 2. Verify API key is active in Resend dashboard
# 3. Check EMAIL_FROM address is valid
# 4. For custom domains, ensure domain is verified in Resend
# 5. Check Resend dashboard for error logs: https://resend.com/emails
```

### Port Already in Use

**Error: "EADDRINUSE: address already in use :::5000"**
```bash
# Solution: Kill the process using port 5000
# On macOS/Linux:
lsof -ti:5000 | xargs kill -9

# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### TypeScript Errors

**Error: "Cannot find module" or type errors**
```bash
# Solution: Rebuild the project
npm run build

# Or clean install:
rm -rf node_modules package-lock.json
npm install
```

### Docker Issues

**Error: "Cannot connect to Docker daemon"**
```bash
# Solution: Start Docker Desktop
# Or on Linux:
sudo systemctl start docker
```

**Error: "Port is already allocated"**
```bash
# Solution: Stop conflicting containers
docker ps
docker stop <container-id>

# Or change port in docker-compose.yml
```

### Husky/Git Hooks Issues

**Error: "Husky - pre-commit hook failed"**
```bash
# Solution: Fix linting errors
npm run lint:fix
npm run format

# Or skip hooks temporarily (not recommended):
git commit --no-verify
```

## Production Deployment Checklist

- [ ] Change all default secrets in `.env`
- [ ] Use strong JWT secrets (generate with: `openssl rand -base64 32`)
- [ ] Set `NODE_ENV=production`
- [ ] Set `COOKIE_SECURE=true`
- [ ] Configure proper CORS origins
- [ ] Use production MongoDB (Atlas, etc.)
- [ ] Set up SSL/TLS certificates
- [ ] Configure reverse proxy (nginx, Caddy)
- [ ] Set up monitoring (PM2, New Relic, etc.)
- [ ] Configure logging service
- [ ] Set up backup strategy
- [ ] Enable MongoDB authentication
- [ ] Review and adjust rate limits
- [ ] Set up CI/CD pipeline

## Next Steps

1. **Customize the API** - Add your business logic
2. **Add Tests** - Write unit and integration tests
3. **Set up CI/CD** - Automate deployment
4. **Add More Features** - Extend functionality
5. **Monitor Performance** - Set up APM tools

## Support

If you encounter any issues:
1. Check the [Troubleshooting](#troubleshooting) section
2. Review the logs: `npm run docker:logs` or check console output
3. Open an issue on GitHub
4. Contact support@boardinghouse.com

---

**Happy Coding! 🎉**

