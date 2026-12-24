# Estrip Development Guide

## 🎯 Development Workflow

### Setting Up Your Development Environment

#### 1. Prerequisites Installation

**Windows**:
- Install Java 17: [Download JDK](https://adoptium.net/)
- Install Node.js 18+: [Download Node.js](https://nodejs.org/)
- Install PostgreSQL: [Download PostgreSQL](https://www.postgresql.org/download/)
- Install Maven: [Download Maven](https://maven.apache.org/download.cgi)
- Install Git: [Download Git](https://git-scm.com/download/win)

Verify installations:
```bash
java -version
node -v
npm -v
mvn -v
psql --version
```

#### 2. Database Setup

```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE estrip_db;

-- Create user (optional)
CREATE USER estrip_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE estrip_db TO estrip_user;

-- Exit psql
\q
```

#### 3. Clone and Setup

```bash
# Navigate to project directory
cd Estrip

# Backend setup
cd backend
mvn clean install
# Update application.properties with your database credentials

# Frontend setup
cd ../frontend
npm install
# Create .env.local file
```

### Running the Application

#### Option 1: Using Batch Scripts (Windows)
```bash
# Terminal 1 - Backend
start-backend.bat

# Terminal 2 - Frontend
start-frontend.bat
```

#### Option 2: Manual Start
```bash
# Terminal 1 - Backend
cd backend
mvn spring-boot:run

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080

## 🏗️ Building New Features

### Backend Feature Development

#### Step 1: Create Entity Model
```java
// backend/src/main/java/com/estrip/model/YourEntity.java
@Entity
@Table(name = "your_table")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class YourEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    // Add fields
    private String name;
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    private LocalDateTime updatedAt;
}
```

#### Step 2: Create Repository
```java
// backend/src/main/java/com/estrip/repository/YourRepository.java
@Repository
public interface YourRepository extends JpaRepository<YourEntity, Long> {
    // Custom query methods
    List<YourEntity> findByName(String name);
}
```

#### Step 3: Create DTOs
```java
// backend/src/main/java/com/estrip/dto/YourRequestDTO.java
@Data
public class YourRequestDTO {
    @NotBlank
    private String name;
}

// backend/src/main/java/com/estrip/dto/YourResponseDTO.java
@Data
public class YourResponseDTO {
    private Long id;
    private String name;
    private LocalDateTime createdAt;
}
```

#### Step 4: Create Service
```java
// backend/src/main/java/com/estrip/service/YourService.java
@Service
public class YourService {
    @Autowired
    private YourRepository repository;
    
    public YourResponseDTO create(YourRequestDTO dto) {
        // Business logic
        YourEntity entity = new YourEntity();
        entity.setName(dto.getName());
        YourEntity saved = repository.save(entity);
        return mapToDTO(saved);
    }
    
    // Add other methods
}
```

#### Step 5: Create Controller
```java
// backend/src/main/java/com/estrip/controller/YourController.java
@RestController
@RequestMapping("/api/your-resource")
@CrossOrigin(origins = "http://localhost:3000")
public class YourController {
    @Autowired
    private YourService service;
    
    @PostMapping
    public ResponseEntity<YourResponseDTO> create(@Valid @RequestBody YourRequestDTO dto) {
        YourResponseDTO response = service.create(dto);
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<YourResponseDTO> getById(@PathVariable Long id) {
        // Implementation
    }
}
```

### Frontend Feature Development

#### Step 1: Define Types
```typescript
// frontend/src/types/your-feature.ts
export interface YourModel {
  id: string;
  name: string;
  createdAt: string;
}

export interface CreateYourRequest {
  name: string;
}
```

#### Step 2: Create API Service
```typescript
// frontend/src/services/your-feature.service.ts
import { api } from './api';
import { YourModel, CreateYourRequest } from '@/types/your-feature';

export const yourFeatureService = {
  getAll: (token: string) =>
    api.get<YourModel[]>('/your-resource', token),
    
  getById: (id: string, token: string) =>
    api.get<YourModel>(`/your-resource/${id}`, token),
    
  create: (data: CreateYourRequest, token: string) =>
    api.post<YourModel>('/your-resource', data, token),
    
  update: (id: string, data: Partial<CreateYourRequest>, token: string) =>
    api.put<YourModel>(`/your-resource/${id}`, data, token),
    
  delete: (id: string, token: string) =>
    api.delete(`/your-resource/${id}`, token),
};
```

#### Step 3: Create Components
```tsx
// frontend/src/components/your-feature/YourComponent.tsx
'use client';

import { useState, useEffect } from 'react';
import { yourFeatureService } from '@/services/your-feature.service';
import { YourModel } from '@/types/your-feature';

export default function YourComponent() {
  const [data, setData] = useState<YourModel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const result = await yourFeatureService.getAll(token);
        setData(result);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {/* Your component JSX */}
    </div>
  );
}
```

#### Step 4: Create Page
```tsx
// frontend/src/app/your-feature/page.tsx
import YourComponent from '@/components/your-feature/YourComponent';

export default function YourFeaturePage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Your Feature</h1>
      <YourComponent />
    </div>
  );
}
```

## 🧪 Testing

### Backend Testing
```java
// backend/src/test/java/com/estrip/service/YourServiceTest.java
@SpringBootTest
public class YourServiceTest {
    @Autowired
    private YourService service;
    
    @Test
    public void testCreate() {
        // Test implementation
    }
}
```

Run tests:
```bash
cd backend
mvn test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📝 Code Style Guidelines

### Java (Backend)
- Use camelCase for methods and variables
- Use PascalCase for classes
- Follow Spring Boot best practices
- Use Lombok annotations (@Data, @Builder, etc.)
- Always validate input with @Valid
- Use proper HTTP status codes

### TypeScript/React (Frontend)
- Use PascalCase for components
- Use camelCase for functions and variables
- Use TypeScript types for all data
- Use functional components with hooks
- Follow React best practices
- Use Tailwind CSS for styling

## 🔧 Common Development Tasks

### Add a New Database Table
1. Create entity model in `backend/src/main/java/com/estrip/model/`
2. Create repository interface
3. Update `application.properties` if needed
4. Run application - Hibernate will create table

### Add a New API Endpoint
1. Add method in controller
2. Implement business logic in service
3. Test with Postman or curl
4. Update frontend service

### Add a New Page
1. Create page file in `frontend/src/app/your-route/page.tsx`
2. Create components in `frontend/src/components/`
3. Add navigation link
4. Test routing

### Install New Dependencies

Backend:
```xml
<!-- Add to pom.xml -->
<dependency>
    <groupId>group</groupId>
    <artifactId>artifact</artifactId>
    <version>version</version>
</dependency>
```

Frontend:
```bash
npm install package-name
```

## 🐛 Debugging

### Backend Debugging
- Check console logs in terminal
- Review `application.properties` configuration
- Check database connection
- Use Spring Boot Actuator for health checks

### Frontend Debugging
- Use browser DevTools
- Check Network tab for API calls
- Review console for errors
- Use React DevTools extension

## 🚀 Deployment

### Backend Production Build
```bash
cd backend
mvn clean package
java -jar target/estrip-backend-1.0.0.jar
```

### Frontend Production Build
```bash
cd frontend
npm run build
npm start
```

## 📚 Additional Resources

- [Spring Boot Best Practices](https://www.baeldung.com/spring-boot)
- [Next.js Best Practices](https://nextjs.org/docs/basic-features/pages)
- [REST API Design](https://restfulapi.net/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Getting Help

- Review the README.md
- Check PROJECT_STRUCTURE.md
- Review existing code examples
- Consult framework documentation
