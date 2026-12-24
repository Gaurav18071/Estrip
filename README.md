# EStrip - AI-Powered Smart Travel Planning Platform

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-green)](https://spring.io/projects/spring-boot)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Java](https://img.shields.io/badge/Java-17-orange)](https://www.oracle.com/java/)

> Your ultimate AI-powered travel companion for exploring Incredible India

## 🌟 Overview

EStrip is a comprehensive travel management platform that combines AI-powered trip planning with smart features for budgeting, safety, and community engagement. Built with modern technologies, it provides travelers with intelligent recommendations, real-time safety features, and seamless trip management.

## ✨ Key Features

- 🤖 **AI-Powered Trip Planning** - Smart recommendations based on preferences
- 🛡️ **Women Safety Mode** - Real-time safety features with SOS functionality
- 💰 **Budget Management** - Track expenses and manage travel budgets
- 🗺️ **Smart Itineraries** - AI-generated day-by-day travel plans
- 🌐 **Community Insights** - Real traveler experiences and reviews
- 🌡️ **Live Data** - Real-time weather, currency rates, and local events
- 🌍 **Language Translator** - Multi-language support (11 languages)
- 💬 **AI Chatbot** - 24/7 travel assistance
- 🏨 **All-in-One Services** - Hotels, cabs, tickets, and more

## 🏗️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: React Hooks

### Backend
- **Framework**: Spring Boot 3.2
- **Language**: Java 17
- **Database**: PostgreSQL
- **ORM**: Spring Data JPA / Hibernate
- **Authentication**: Spring Security + JWT
- **Build Tool**: Maven

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Java 17+
- Maven 3.8+
- PostgreSQL 14+

### Backend Setup
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend runs on: `http://localhost:8080`

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: `http://localhost:3000`

## 📂 Project Structure

```
Estrip/
├── backend/              # Spring Boot backend
│   ├── src/main/java/
│   └── pom.xml
├── frontend/             # Next.js frontend
│   ├── src/
│   └── package.json
├── docs/                 # All documentation
└── old-version/          # Previous HTML/CSS/JS version
```

## 📚 Documentation

All documentation is located in the [`docs/`](./docs) folder:

- [Complete Setup Guide](./docs/SETUP_COMPLETE.md)
- [Development Guide](./docs/DEVELOPMENT_GUIDE.md)
- [Project Structure](./docs/PROJECT_STRUCTURE.md)
- [Frontend Documentation](./docs/FRONTEND_SETUP.md)
- [Backend Documentation](./docs/BACKEND_README.md)
- [GitHub Setup](./docs/GITHUB_SETUP.md)

## 🎯 Main Modules

1. AI-powered trip planner
2. Destination discovery
3. Smart itinerary generation
4. Budget and expense management
5. Interactive maps and routes
6. Women safety mode with SOS
7. Live weather and currency
8. AI travel chatbot
9. Language translator
10. Cultural events and festivals
11. Community reviews and ratings
12. Admin dashboard

## 📱 Pages

- **Home** (`/`) - Landing page with all features
- **Discover** (`/discover`) - Destination discovery
- **Trip Planner** (`/trip-planner`) - AI trip planning
- **Safety** (`/safety`) - Women safety features
- **Community** (`/community`) - Travel community
- **About** (`/about`) - Platform information



## 📄 License

Proprietary - All rights reserved

## 👥 Team

- **Gaurav Mishra and Krish Rawat** - Full Stack Developers

---

**Built with ❤️ for travelers worldwide**

🌐 Explore. Plan. Travel Safe.
