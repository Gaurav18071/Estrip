# Estrip - AI-Powered Smart Travel Planning Platform

Estrip is a comprehensive travel management platform that combines AI-powered trip planning with smart features for budgeting, safety, and community engagement.

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: React Context / Hooks

### Backend
- **Framework**: Spring Boot 3.2
- **Language**: Java 17
- **Build Tool**: Maven
- **Database**: PostgreSQL
- **ORM**: Spring Data JPA / Hibernate
- **Authentication**: Spring Security + JWT
- **API**: RESTful

## 📦 Project Structure

```
Estrip/
├── frontend/           # Next.js Frontend Application
│   ├── src/
│   │   ├── app/       # Next.js App Router pages
│   │   ├── components/# React components
│   │   ├── lib/       # Utility functions
│   │   ├── services/  # API services
│   │   ├── types/     # TypeScript type definitions
│   │   ├── contexts/  # React contexts
│   │   └── hooks/     # Custom React hooks
│   └── public/        # Static assets
│
└── backend/           # Spring Boot Backend API
    └── src/
        └── main/
            ├── java/com/estrip/
            │   ├── config/        # Configuration classes
            │   ├── controller/    # REST controllers
            │   ├── service/       # Business logic
            │   ├── repository/    # Database repositories
            │   ├── model/         # Entity models
            │   ├── dto/           # Data transfer objects
            │   ├── security/      # Security configuration
            │   └── exception/     # Exception handling
            └── resources/
                └── application.properties
```

## 🎯 Core Features

### 1. AI-Powered Trip Planner
- Intelligent destination recommendations
- Automated itinerary generation
- Personalized travel suggestions

### 2. Destination Discovery
- Explore popular destinations
- Browse trending locations
- Filter by preferences and budget

### 3. Smart Itinerary Management
- Day-by-day activity planning
- Time optimization
- Location-based suggestions

### 4. Budget & Expense Management
- Real-time expense tracking
- Budget allocation and monitoring
- Currency conversion
- Spending analytics

### 5. Interactive Maps & Routes
- Route planning and optimization
- Points of interest
- Distance and time calculations

### 6. Women Safety Mode & SOS
- Emergency contact management
- One-tap SOS alerts
- Location sharing
- Safe route recommendations

### 7. Live Weather & Currency
- Real-time weather forecasts
- Multi-currency support
- Exchange rate updates

### 8. AI Travel Chatbot
- 24/7 travel assistance
- Destination information
- Booking help
- Travel tips

### 9. Language Translator
- Multi-language support
- Real-time translation
- Common phrases guide

### 10. Cultural Events & Festivals
- Local event calendar
- Festival recommendations
- Cultural highlights

### 11. Community & Reviews
- User reviews and ratings
- Travel stories
- Photo sharing
- Community recommendations

### 12. Admin Dashboard
- User management
- Content moderation
- Analytics and insights
- System monitoring

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Java 17+
- Maven 3.8+
- PostgreSQL 14+

### Backend Setup

1. **Install PostgreSQL and create database**:
```sql
CREATE DATABASE estrip_db;
```

2. **Navigate to backend directory**:
```bash
cd backend
```

3. **Update database credentials in `src/main/resources/application.properties`**:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

4. **Build and run**:
```bash
mvn clean install
mvn spring-boot:run
```

Backend will run on `http://localhost:8080`

### Frontend Setup

1. **Navigate to frontend directory**:
```bash
cd frontend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Run development server**:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🔧 Development

### Backend Commands
```bash
# Build project
mvn clean install

# Run application
mvn spring-boot:run

# Run tests
mvn test

# Package as JAR
mvn package
```

### Frontend Commands
```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type checking
npm run type-check
```

## 📝 API Documentation

API documentation will be available at:
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- API Docs: `http://localhost:8080/api-docs`

## 🔐 Environment Variables

### Frontend `.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_APP_NAME=Estrip
```

### Backend `application.properties`
```
spring.datasource.url=jdbc:postgresql://localhost:5432/estrip_db
spring.datasource.username=postgres
spring.datasource.password=your_password
jwt.secret=your-secret-key
```

## 🚦 Current Status

✅ Project structure setup complete
✅ Tech stack configured
⏳ Feature implementation in progress

## 📄 License

This project is proprietary software.

## 👥 Contributors

- Gaurav Mishra

---

**Built with ❤️ for travelers worldwide**
