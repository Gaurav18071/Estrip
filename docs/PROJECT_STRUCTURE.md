# Estrip - Project Structure Overview

## 📁 Directory Structure

```
Estrip/
├── 📂 backend/                    # Spring Boot Backend API
│   ├── 📂 src/
│   │   ├── 📂 main/
│   │   │   ├── 📂 java/com/estrip/
│   │   │   │   ├── 📄 EstripApplication.java    # Main Spring Boot application
│   │   │   │   ├── 📂 config/                   # Configuration classes
│   │   │   │   │   └── [CORS, Security, JWT, etc.]
│   │   │   │   ├── 📂 controller/               # REST API endpoints
│   │   │   │   │   └── [AuthController, TripController, etc.]
│   │   │   │   ├── 📂 service/                  # Business logic layer
│   │   │   │   │   └── [AuthService, TripService, etc.]
│   │   │   │   ├── 📂 repository/               # Database repositories (JPA)
│   │   │   │   │   └── [UserRepository, TripRepository, etc.]
│   │   │   │   ├── 📂 model/                    # JPA Entity models
│   │   │   │   │   └── [User, Trip, Itinerary, etc.]
│   │   │   │   ├── 📂 dto/                      # Data Transfer Objects
│   │   │   │   │   └── [LoginDTO, TripDTO, etc.]
│   │   │   │   ├── 📂 security/                 # Security configuration
│   │   │   │   │   └── [JwtFilter, JwtUtil, SecurityConfig]
│   │   │   │   └── 📂 exception/                # Exception handling
│   │   │   │       └── [GlobalExceptionHandler, CustomExceptions]
│   │   │   └── 📂 resources/
│   │   │       └── 📄 application.properties    # Configuration
│   │   └── 📂 test/                            # Test files
│   ├── 📄 pom.xml                              # Maven dependencies
│   └── 📄 .gitignore
│
├── 📂 frontend/                   # Next.js Frontend
│   ├── 📂 src/
│   │   ├── 📂 app/                             # Next.js App Router
│   │   │   ├── 📄 layout.tsx                   # Root layout
│   │   │   ├── 📄 page.tsx                     # Home page
│   │   │   ├── 📂 auth/                        # Authentication pages
│   │   │   │   ├── 📂 login/
│   │   │   │   └── 📂 register/
│   │   │   ├── 📂 dashboard/                   # User dashboard
│   │   │   ├── 📂 trips/                       # Trip management
│   │   │   ├── 📂 discover/                    # Destination discovery
│   │   │   ├── 📂 safety/                      # Safety features
│   │   │   ├── 📂 community/                   # Community & reviews
│   │   │   └── 📂 admin/                       # Admin dashboard
│   │   ├── 📂 components/                      # React components
│   │   │   ├── 📂 ui/                          # shadcn/ui components
│   │   │   ├── 📂 layout/                      # Layout components
│   │   │   │   ├── 📄 Navbar.tsx
│   │   │   │   ├── 📄 Footer.tsx
│   │   │   │   └── 📄 Sidebar.tsx
│   │   │   ├── 📂 trip/                        # Trip-related components
│   │   │   ├── 📂 itinerary/                   # Itinerary components
│   │   │   ├── 📂 maps/                        # Map components
│   │   │   └── 📂 safety/                      # Safety components
│   │   ├── 📂 lib/                             # Utility functions
│   │   │   └── 📄 utils.ts                     # Common utilities
│   │   ├── 📂 services/                        # API services
│   │   │   ├── 📄 api.ts                       # API client
│   │   │   ├── 📄 auth.service.ts              # Authentication
│   │   │   ├── 📄 trip.service.ts              # Trip management
│   │   │   └── 📄 [other services]
│   │   ├── 📂 types/                           # TypeScript types
│   │   │   └── 📄 index.ts                     # Type definitions
│   │   ├── 📂 contexts/                        # React contexts
│   │   │   ├── 📄 AuthContext.tsx              # Auth state
│   │   │   └── 📄 TripContext.tsx              # Trip state
│   │   ├── 📂 hooks/                           # Custom React hooks
│   │   │   ├── 📄 useAuth.ts
│   │   │   └── 📄 useTrips.ts
│   │   └── 📂 utils/                           # Helper functions
│   ├── 📂 public/                              # Static assets
│   ├── 📄 package.json                         # Dependencies
│   ├── 📄 tsconfig.json                        # TypeScript config
│   ├── 📄 tailwind.config.ts                   # Tailwind config
│   ├── 📄 next.config.ts                       # Next.js config
│   ├── 📄 components.json                      # shadcn/ui config
│   └── 📄 .env.local                           # Environment variables
│
├── 📄 README.md                               # Main documentation
├── 📄 PROJECT_STRUCTURE.md                    # This file
├── 📄 start-backend.bat                       # Backend start script
└── 📄 start-frontend.bat                      # Frontend start script
```

## 🔄 Data Flow

```
User Request
    ↓
Next.js Frontend (Port 3000)
    ↓
API Service Layer (src/services/*)
    ↓
HTTP Request
    ↓
Spring Boot Backend (Port 8080)
    ↓
Controller Layer (REST endpoints)
    ↓
Service Layer (Business logic)
    ↓
Repository Layer (JPA)
    ↓
PostgreSQL Database
```

## 🎯 Module Organization

### Backend Modules (by package)

#### 1. **config/** - Configuration
- `SecurityConfig.java` - Spring Security setup
- `JwtConfig.java` - JWT token configuration
- `CorsConfig.java` - CORS settings
- `DatabaseConfig.java` - Database configuration

#### 2. **controller/** - REST API Endpoints
- `AuthController.java` - Authentication endpoints
- `UserController.java` - User management
- `TripController.java` - Trip CRUD operations
- `ItineraryController.java` - Itinerary management
- `ExpenseController.java` - Expense tracking
- `DestinationController.java` - Destination discovery
- `ReviewController.java` - Reviews and ratings
- `SafetyController.java` - Safety features
- `WeatherController.java` - Weather API
- `CurrencyController.java` - Currency conversion
- `ChatbotController.java` - AI chatbot
- `AdminController.java` - Admin operations

#### 3. **service/** - Business Logic
- Implements core business logic
- Communicates with repositories
- Handles data transformation

#### 4. **repository/** - Data Access
- JPA repositories extending `JpaRepository`
- Custom query methods
- Database operations

#### 5. **model/** - JPA Entities
- `User.java`
- `Trip.java`
- `Itinerary.java`
- `Activity.java`
- `Expense.java`
- `Destination.java`
- `Review.java`
- `EmergencyContact.java`
- `SOSAlert.java`

#### 6. **dto/** - Data Transfer Objects
- Request/Response objects
- Input validation
- Data mapping between layers

#### 7. **security/** - Security Components
- `JwtTokenProvider.java` - JWT generation/validation
- `JwtAuthenticationFilter.java` - Request filter
- `UserDetailsServiceImpl.java` - Load user details

#### 8. **exception/** - Error Handling
- `GlobalExceptionHandler.java` - Centralized exception handling
- Custom exception classes
- Error response formatting

### Frontend Modules (by feature)

#### 1. **Authentication** (`/auth`)
- Login page
- Registration page
- Password reset
- Profile management

#### 2. **Dashboard** (`/dashboard`)
- User overview
- Quick actions
- Recent trips
- Statistics

#### 3. **Trip Planning** (`/trips`)
- Create new trip
- View all trips
- Edit trip details
- Delete trip

#### 4. **Itinerary Management** (`/trips/[id]/itinerary`)
- Day-by-day planning
- Activity scheduling
- Location mapping
- Time optimization

#### 5. **Budget & Expenses** (`/trips/[id]/expenses`)
- Add expenses
- Track spending
- Budget vs actual
- Currency conversion

#### 6. **Destination Discovery** (`/discover`)
- Browse destinations
- Search and filter
- Trending locations
- Recommendations

#### 7. **Safety Mode** (`/safety`)
- Emergency contacts
- SOS alerts
- Location sharing
- Safe routes

#### 8. **Community** (`/community`)
- Reviews and ratings
- Travel stories
- Photo sharing
- User profiles

#### 9. **Admin Panel** (`/admin`)
- User management
- Content moderation
- Analytics
- System monitoring

## 🔌 API Endpoints (Planned)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/logout` - User logout

### Trips
- `GET /api/trips` - Get all trips
- `POST /api/trips` - Create trip
- `GET /api/trips/{id}` - Get trip by ID
- `PUT /api/trips/{id}` - Update trip
- `DELETE /api/trips/{id}` - Delete trip

### Itinerary
- `GET /api/trips/{tripId}/itineraries` - Get itineraries
- `POST /api/trips/{tripId}/itineraries` - Create itinerary
- `PUT /api/itineraries/{id}` - Update itinerary
- `DELETE /api/itineraries/{id}` - Delete itinerary

### Expenses
- `GET /api/trips/{tripId}/expenses` - Get expenses
- `POST /api/trips/{tripId}/expenses` - Add expense
- `PUT /api/expenses/{id}` - Update expense
- `DELETE /api/expenses/{id}` - Delete expense

### And more...

## 🗃️ Database Schema (Planned)

### Core Tables
- `users` - User accounts
- `trips` - Trip information
- `itineraries` - Daily itineraries
- `activities` - Activities within itineraries
- `expenses` - Expense tracking
- `destinations` - Destination information
- `reviews` - User reviews
- `emergency_contacts` - Safety contacts
- `sos_alerts` - Emergency alerts

### Relationships
- User → Trips (One-to-Many)
- Trip → Itineraries (One-to-Many)
- Itinerary → Activities (One-to-Many)
- Trip → Expenses (One-to-Many)
- User → Reviews (One-to-Many)
- User → EmergencyContacts (One-to-Many)

## 🚀 Next Steps

1. ✅ Project structure setup
2. ⏳ Implement authentication system
3. ⏳ Build user management
4. ⏳ Create trip planning module
5. ⏳ Develop itinerary system
6. ⏳ Add budget management
7. ⏳ Integrate maps and routes
8. ⏳ Implement safety features
9. ⏳ Build community features
10. ⏳ Create admin dashboard
11. ⏳ Add AI chatbot
12. ⏳ Integrate weather and currency APIs

## 📚 Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
