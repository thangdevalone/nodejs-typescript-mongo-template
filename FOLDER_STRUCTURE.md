# 📁 Complete Folder Structure

Visual representation of the entire project structure with descriptions.

```
Multi-Owner-Boarding-House-Management-System-API/
│
├── 📄 .dockerignore                    # Files to ignore in Docker builds
├── 📄 .env.example                     # Environment variables template
├── 📄 .eslintrc.json                   # ESLint configuration
├── 📄 .gitignore                       # Git ignore rules
├── 📄 .lintstagedrc.json               # lint-staged configuration
├── 📄 .prettierrc                      # Prettier code formatting rules
│
├── 📄 API_EXAMPLES.md                  # Complete API usage examples
├── 📄 Dockerfile                       # Docker container configuration
├── 📄 FOLDER_STRUCTURE.md              # This file
├── 📄 INSTALLATION.md                  # Installation instructions
├── 📄 PROJECT_SUMMARY.md               # Comprehensive project overview
├── 📄 QUICK_REFERENCE.md               # Quick command reference
├── 📄 README.md                        # Main project documentation
├── 📄 SETUP.md                         # Detailed setup guide
│
├── 📄 docker-compose.yml               # Docker Compose configuration
├── 📄 package.json                     # Project dependencies & scripts
├── 📄 swagger.yaml                     # OpenAPI 3.0 specification
├── 📄 tsconfig.json                    # TypeScript compiler configuration
│
├── 📁 .husky/                          # Git hooks configuration
│   └── 📄 pre-commit                   # Pre-commit hook script
│
└── 📁 src/                             # Source code directory
    │
    ├── 📄 index.ts                     # Application entry point
    │
    ├── 📁 config/                      # Configuration files
    │   ├── 📄 app.ts                   # Application settings
    │   ├── 📄 database.ts              # MongoDB connection setup
    │   ├── 📄 email.ts                 # Email service configuration
    │   ├── 📄 jwt.ts                   # JWT & cookie settings
    │   └── 📄 swagger.ts               # Swagger documentation setup
    │
    ├── 📁 controllers/                 # Request handlers
    │   ├── 📄 auth.controller.ts       # Authentication endpoints
    │   ├── 📄 health.controller.ts     # Health check endpoint
    │   └── 📄 user.controller.ts       # User management endpoints
    │
    ├── 📁 services/                    # Business logic layer
    │   ├── 📄 auth.service.ts          # Authentication logic
    │   ├── 📄 email.service.ts         # Email sending logic
    │   └── 📄 token.service.ts         # Token generation/validation
    │
    ├── 📁 models/                      # Database models
    │   ├── 📄 User.model.ts            # User schema & model
    │   ├── 📄 RefreshToken.model.ts    # Refresh token schema
    │   └── 📄 VerificationToken.model.ts # Email verification token schema
    │
    ├── 📁 routes/                      # API route definitions
    │   ├── 📄 auth.routes.ts           # Authentication routes
    │   ├── 📄 health.routes.ts         # Health check route
    │   ├── 📄 user.routes.ts           # User management routes
    │   └── 📄 index.ts                 # Route aggregator
    │
    ├── 📁 middleware/                  # Express middleware
    │   ├── 📄 auth.middleware.ts       # JWT authentication
    │   ├── 📄 error.middleware.ts      # Error handling
    │   ├── 📄 rateLimiter.middleware.ts # Rate limiting
    │   └── 📄 validation.middleware.ts  # Input validation with Zod
    │
    ├── 📁 utils/                       # Utility functions
    │   ├── 📄 ApiError.ts              # Custom error class
    │   ├── 📄 ApiResponse.ts           # Standardized API responses
    │   ├── 📄 asyncHandler.ts          # Async error wrapper
    │   └── 📄 logger.ts                # Logging utility
    │
    ├── 📁 emails/                      # Email templates
    │   └── 📁 templates/
    │       ├── 📄 verification.html    # Email verification template
    │       └── 📄 welcome.html         # Welcome email template
    │
    └── 📁 types/                       # TypeScript type definitions
        ├── 📄 express.d.ts             # Express type extensions
        └── 📄 index.ts                 # Custom type definitions
```

## 📊 File Count Summary

### Root Level
- Configuration Files: 7
- Documentation Files: 7
- Docker Files: 2
- Package Files: 2
- **Total Root Files: 18**

### Source Code (`src/`)
- Entry Point: 1
- Config Files: 5
- Controllers: 3
- Services: 3
- Models: 3
- Routes: 4
- Middleware: 4
- Utils: 4
- Email Templates: 2
- Type Definitions: 2
- **Total Source Files: 31**

### Git Hooks
- Husky Files: 1

**Grand Total: 50 files**

## 📝 File Descriptions

### Root Configuration Files

| File | Purpose |
|------|---------|
| `.dockerignore` | Specifies files to exclude from Docker builds |
| `.env.example` | Template for environment variables |
| `.eslintrc.json` | ESLint rules for code quality |
| `.gitignore` | Files to exclude from Git |
| `.lintstagedrc.json` | Configuration for pre-commit linting |
| `.prettierrc` | Code formatting rules |
| `tsconfig.json` | TypeScript compiler options |

### Docker Files

| File | Purpose |
|------|---------|
| `Dockerfile` | Multi-stage Docker build configuration |
| `docker-compose.yml` | Docker Compose orchestration |

### Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Main project documentation |
| `SETUP.md` | Detailed setup instructions |
| `INSTALLATION.md` | Step-by-step installation guide |
| `API_EXAMPLES.md` | Complete API usage examples |
| `PROJECT_SUMMARY.md` | Comprehensive project overview |
| `QUICK_REFERENCE.md` | Quick command reference |
| `FOLDER_STRUCTURE.md` | This file - project structure |

### API Documentation

| File | Purpose |
|------|---------|
| `swagger.yaml` | OpenAPI 3.0 specification |

### Package Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies and npm scripts |

## 🗂️ Directory Purposes

### `src/config/`
Contains all configuration files for the application:
- Database connection
- Email service
- JWT settings
- Swagger documentation
- Application settings

### `src/controllers/`
HTTP request handlers that:
- Receive requests
- Validate input
- Call services
- Return responses

### `src/services/`
Business logic layer that:
- Implements core functionality
- Interacts with models
- Handles complex operations
- Maintains separation of concerns

### `src/models/`
Database schemas and models:
- User model with authentication
- Token models for JWT
- Mongoose schemas
- Database indexes

### `src/routes/`
API route definitions:
- Route paths
- HTTP methods
- Middleware chains
- Controller mappings

### `src/middleware/`
Express middleware functions:
- Authentication
- Authorization
- Error handling
- Input validation
- Rate limiting

### `src/utils/`
Helper functions and utilities:
- Error handling
- Response formatting
- Async wrappers
- Logging

### `src/emails/templates/`
HTML email templates:
- Verification emails
- Welcome emails
- Styled with inline CSS

### `src/types/`
TypeScript type definitions:
- Custom types
- Interface definitions
- Type extensions

## 🎯 Key Entry Points

### Application Entry
```
src/index.ts
```
Main application file that:
- Initializes Express
- Connects to database
- Sets up middleware
- Registers routes
- Starts server

### API Routes
```
src/routes/index.ts
```
Central route aggregator that:
- Imports all route modules
- Applies version prefix
- Exports combined router

### Configuration
```
src/config/app.ts
```
Main configuration that:
- Loads environment variables
- Exports app settings
- Provides defaults

## 📦 Build Output

When you run `npm run build`, TypeScript compiles to:

```
dist/                           # Build output (not in repo)
├── config/
├── controllers/
├── services/
├── models/
├── routes/
├── middleware/
├── utils/
├── emails/
├── types/
└── index.js                    # Compiled entry point
```

## 🐳 Docker Volumes

When running with Docker:

```
Docker Volumes (persistent data)
├── mongo-data/                 # MongoDB data
└── mongo-config/               # MongoDB configuration
```

## 🔍 Hidden Files (in .gitignore)

These files are generated but not tracked:

```
node_modules/                   # Dependencies
dist/                          # Build output
.env                           # Environment variables
*.log                          # Log files
coverage/                      # Test coverage
.DS_Store                      # macOS files
```

## 📊 Lines of Code Estimate

| Category | Files | Estimated LOC |
|----------|-------|---------------|
| Controllers | 3 | ~400 |
| Services | 3 | ~500 |
| Models | 3 | ~300 |
| Routes | 4 | ~200 |
| Middleware | 4 | ~300 |
| Utils | 4 | ~200 |
| Config | 5 | ~200 |
| Types | 2 | ~100 |
| Email Templates | 2 | ~200 |
| Entry Point | 1 | ~150 |
| **Total** | **31** | **~2,550** |

## 🎨 Code Organization Principles

### 1. Separation of Concerns
- Controllers handle HTTP
- Services handle business logic
- Models handle data

### 2. Single Responsibility
- Each file has one clear purpose
- Functions do one thing well

### 3. Dependency Direction
```
Controllers → Services → Models
     ↓           ↓
  Middleware   Utils
```

### 4. Configuration Centralization
- All config in `src/config/`
- Environment variables in `.env`
- No hardcoded values

## 🚀 Adding New Features

To add a new feature (e.g., "Property Management"):

```
1. Create model:        src/models/Property.model.ts
2. Create service:      src/services/property.service.ts
3. Create controller:   src/controllers/property.controller.ts
4. Create routes:       src/routes/property.routes.ts
5. Register routes:     src/routes/index.ts
6. Update Swagger:      swagger.yaml
```

## 📚 Related Documentation

- **Setup Guide**: `SETUP.md`
- **API Examples**: `API_EXAMPLES.md`
- **Quick Reference**: `QUICK_REFERENCE.md`
- **Installation**: `INSTALLATION.md`
- **Project Summary**: `PROJECT_SUMMARY.md`

---

**This structure follows industry best practices and is designed for scalability and maintainability.**

