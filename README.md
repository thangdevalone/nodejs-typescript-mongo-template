# 🏠 Boarding House Management System API

A production-ready, modern Node.js backend built with TypeScript, Express, MongoDB, and JWT authentication. Features include email verification, refresh tokens stored in HTTP-only cookies, comprehensive API documentation, and Docker support.

## ✨ Features

- **🔐 Complete Authentication System**
  - User registration with email verification
  - Login/Logout with JWT tokens
  - Access & Refresh token mechanism
  - Tokens stored in HTTP-only cookies
  - Email verification flow with expiry
  - Resend verification email functionality

- **🛡️ Security Best Practices**
  - Helmet.js for security headers
  - CORS configuration
  - Rate limiting (general, auth, and email-specific)
  - Password hashing with bcrypt
  - JWT token validation
  - HTTP-only cookies for token storage
  - Input validation with Zod

- **📧 Email System**
  - Resend API integration
  - HTML email templates
  - Verification emails
  - Welcome emails
  - Simple API key configuration

- **📚 API Documentation**
  - Swagger/OpenAPI 3.0 specification
  - Interactive API documentation at `/docs`
  - Complete endpoint documentation

- **🏗️ Clean Architecture**
  - Separation of concerns (Controllers, Services, Models)
  - Middleware-based architecture
  - Centralized error handling
  - Request logging with Morgan
  - TypeScript for type safety

- **🐳 Docker Support**
  - Multi-stage Dockerfile for optimized builds
  - Docker Compose with MongoDB
  - Health checks
  - Production-ready configuration

- **🔧 Developer Experience**
  - ESLint + Prettier for code quality
  - Husky + lint-staged for pre-commit hooks
  - Hot reload in development
  - TypeScript strict mode
  - Comprehensive logging

## 📋 Prerequisites

- Node.js >= 20.0.0
- npm >= 10.0.0
- MongoDB >= 7.0 (or use Docker)
- Resend API key (get free at https://resend.com)

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd Multi-Owner-Boarding-House-Management-System-API

# Install dependencies
npm install
```

### 2. Environment Configuration

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your configuration
# Important: Update these values:
# - MONGODB_URI
# - JWT_ACCESS_SECRET
# - JWT_REFRESH_SECRET
# - RESEND_API_KEY
# - FRONTEND_URL
```

### 3. Run Locally

```bash
# Development mode with hot reload
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

The API will be available at:
- **API**: http://localhost:5000
- **Documentation**: http://localhost:5000/docs
- **Health Check**: http://localhost:5000/health

### 4. Run with Docker

```bash
# Build and start all services
npm run docker:up

# View logs
npm run docker:logs

# Stop all services
npm run docker:down
```

## 📁 Project Structure

```
Multi-Owner-Boarding-House-Management-System-API/
├── src/
│   ├── config/              # Configuration files
│   │   ├── app.ts           # App configuration
│   │   ├── database.ts      # MongoDB connection
│   │   ├── email.ts         # Email configuration
│   │   ├── jwt.ts           # JWT & cookie configuration
│   │   └── swagger.ts       # Swagger setup
│   ├── controllers/         # Route controllers
│   │   ├── auth.controller.ts
│   │   ├── user.controller.ts
│   │   └── health.controller.ts
│   ├── services/            # Business logic
│   │   ├── auth.service.ts
│   │   ├── email.service.ts
│   │   └── token.service.ts
│   ├── models/              # Mongoose models
│   │   ├── User.model.ts
│   │   ├── RefreshToken.model.ts
│   │   └── VerificationToken.model.ts
│   ├── routes/              # API routes
│   │   ├── auth.routes.ts
│   │   ├── user.routes.ts
│   │   ├── health.routes.ts
│   │   └── index.ts
│   ├── middleware/          # Express middleware
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   ├── validation.middleware.ts
│   │   └── rateLimiter.middleware.ts
│   ├── utils/               # Utility functions
│   │   ├── ApiError.ts
│   │   ├── ApiResponse.ts
│   │   ├── asyncHandler.ts
│   │   └── logger.ts
│   ├── emails/              # Email templates
│   │   └── templates/
│   │       ├── verification.html
│   │       └── welcome.html
│   ├── types/               # TypeScript types
│   │   ├── express.d.ts
│   │   └── index.ts
│   └── index.ts             # Application entry point
├── swagger.yaml             # OpenAPI specification
├── Dockerfile               # Docker configuration
├── docker-compose.yml       # Docker Compose configuration
├── tsconfig.json            # TypeScript configuration
├── .eslintrc.json           # ESLint configuration
├── .prettierrc              # Prettier configuration
├── .env.example             # Environment variables example
└── package.json             # Project dependencies
```

## 🔑 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/v1/auth/register` | Register new user | No |
| POST | `/api/v1/auth/login` | Login user | No |
| POST | `/api/v1/auth/verify-email` | Verify email address | No |
| POST | `/api/v1/auth/resend-verification` | Resend verification email | No |
| POST | `/api/v1/auth/refresh-token` | Refresh access token | No |
| POST | `/api/v1/auth/logout` | Logout user | Yes |
| GET | `/api/v1/auth/profile` | Get user profile | Yes |

### Users

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/v1/users` | Get all users | Yes (Admin) |
| GET | `/api/v1/users/:id` | Get user by ID | Yes |
| PUT | `/api/v1/users/:id` | Update user | Yes |
| DELETE | `/api/v1/users/:id` | Delete user | Yes (Admin) |

### Health

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/health` | Health check | No |

## 📧 Email Configuration

### Using Resend (Recommended)

Resend is a modern email API that provides excellent deliverability and is simple to configure.

1. **Create a Resend Account**
   - Sign up at: https://resend.com
   - Free tier includes 100 emails/day

2. **Get Your API Key**
   - Go to: https://resend.com/api-keys
   - Create a new API key
   - Copy the API key (starts with `re_`)

3. **Add Your Domain (Optional but Recommended)**
   - Go to: https://resend.com/domains
   - Add and verify your domain
   - Or use Resend's test domain for development

4. **Update `.env`**:

```env
RESEND_API_KEY=re_your_api_key_here
EMAIL_FROM=noreply@yourdomain.com
EMAIL_FROM_NAME=Boarding House Management
```

**Note:** For development, you can use `onboarding@resend.dev` as the `EMAIL_FROM` address without domain verification.

## 🔒 Security Notes

### Production Checklist

- [ ] Change all default secrets in `.env`
- [ ] Use strong, randomly generated JWT secrets
- [ ] Enable HTTPS in production
- [ ] Set `COOKIE_SECURE=true` in production
- [ ] Configure proper CORS origins
- [ ] Use environment-specific rate limits
- [ ] Enable MongoDB authentication
- [ ] Use a reverse proxy (nginx, Caddy)
- [ ] Implement CSRF protection if needed
- [ ] Set up monitoring and logging
- [ ] Regular security updates

### CSRF Protection

While this API uses HTTP-only cookies, consider implementing CSRF protection for production:
- Use the `csurf` package
- Implement double-submit cookie pattern
- Use SameSite cookie attribute (already configured)

## 🧪 Testing

```bash
# Run linting
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Type checking
npm run type-check
```

## 📦 Deployment

### Deploy to AWS ECS

1. Build Docker image
2. Push to ECR
3. Create ECS task definition
4. Deploy to ECS service

### Deploy to Render

1. Connect your repository
2. Set environment variables
3. Deploy as Docker container

### Deploy to Railway

1. Connect your repository
2. Add MongoDB plugin
3. Set environment variables
4. Deploy

## 🛠️ Scripts

```bash
npm run dev              # Start development server with hot reload
npm run build            # Build TypeScript to JavaScript
npm start                # Run production build
npm run lint             # Run ESLint
npm run lint:fix         # Fix ESLint issues
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting
npm run type-check       # Run TypeScript type checking
npm run docker:build     # Build Docker image
npm run docker:up        # Start Docker containers
npm run docker:down      # Stop Docker containers
npm run docker:logs      # View Docker logs
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Express.js for the web framework
- MongoDB for the database
- TypeScript for type safety
- All the amazing open-source libraries used in this project

## 📞 Support

For support, email support@boardinghouse.com or open an issue in the repository.

---

**Built with ❤️ using Node.js, TypeScript, Express, and MongoDB**

