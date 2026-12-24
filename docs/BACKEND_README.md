# EStrip Backend - Java Source

This directory contains the main Java source code for the EStrip Spring Boot backend.

## Package Structure

```
com.estrip/
├── EstripApplication.java   # Main Spring Boot application class
├── config/                   # Configuration classes
├── controller/               # REST API controllers
├── service/                  # Business logic services
├── repository/               # Data access repositories
├── model/                    # JPA entity models
├── dto/                      # Data Transfer Objects
├── security/                 # Security and JWT configuration
├── exception/                # Exception handling
└── README.md                 # This file
```

## Main Application Class

**EstripApplication.java** - Entry point of the Spring Boot application

```java
@SpringBootApplication
public class EstripApplication {
    public static void main(String[] args) {
        SpringApplication.run(EstripApplication.class, args);
    }
}
```

## Package Details

### 📁 config/
Configuration classes for Spring Boot components

**Will contain:**
- `SecurityConfig.java` - Spring Security configuration
- `JwtConfig.java` - JWT token configuration
- `CorsConfig.java` - CORS settings
- `WebConfig.java` - Web MVC configuration

### 📁 controller/
REST API endpoint controllers

**Will contain:**
- `AuthController.java` - Authentication endpoints (login, register)
- `UserController.java` - User management endpoints
- `TripController.java` - Trip CRUD operations
- `ItineraryController.java` - Itinerary management
- `ExpenseController.java` - Expense tracking
- `DestinationController.java` - Destination information
- `ReviewController.java` - Reviews and ratings
- `SafetyController.java` - Safety features
- `WeatherController.java` - Weather data
- `CurrencyController.java` - Currency conversion

**Example Structure:**
```java
@RestController
@RequestMapping("/api/trips")
@CrossOrigin(origins = "http://localhost:3000")
public class TripController {
    
    @Autowired
    private TripService tripService;
    
    @GetMapping
    public ResponseEntity<List<TripDTO>> getAllTrips() {
        // Implementation
    }
}
```

### 📁 service/
Business logic layer

**Will contain:**
- `AuthService.java` - Authentication logic
- `UserService.java` - User operations
- `TripService.java` - Trip business logic
- `ItineraryService.java` - Itinerary operations
- `ExpenseService.java` - Expense calculations
- And more...

**Purpose:**
- Implements business rules
- Coordinates between controllers and repositories
- Handles data transformation
- Performs validations

### 📁 repository/
Data access layer (JPA repositories)

**Will contain:**
- `UserRepository.java` - User data access
- `TripRepository.java` - Trip data access
- `ItineraryRepository.java` - Itinerary data access
- `ExpenseRepository.java` - Expense data access
- And more...

**Example:**
```java
@Repository
public interface TripRepository extends JpaRepository<Trip, Long> {
    List<Trip> findByUserId(Long userId);
    List<Trip> findByStatus(String status);
}
```

### 📁 model/
JPA entity models (database tables)

**Will contain:**
- `User.java` - User entity
- `Trip.java` - Trip entity
- `Itinerary.java` - Itinerary entity
- `Activity.java` - Activity entity
- `Expense.java` - Expense entity
- `Destination.java` - Destination entity
- `Review.java` - Review entity
- `EmergencyContact.java` - Emergency contact entity
- `SOSAlert.java` - SOS alert entity

**Example:**
```java
@Entity
@Table(name = "trips")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Trip {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
    
    private String title;
    private String destination;
    private LocalDate startDate;
    private LocalDate endDate;
    
    @Enumerated(EnumType.STRING)
    private TripStatus status;
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    private LocalDateTime updatedAt;
}
```

### 📁 dto/
Data Transfer Objects

**Purpose:**
- Separate API layer from database entities
- Control what data is exposed to clients
- Validate input data

**Will contain:**
- `LoginRequestDTO.java` - Login request
- `RegisterRequestDTO.java` - Registration request
- `AuthResponseDTO.java` - Authentication response
- `TripDTO.java` - Trip data
- `CreateTripDTO.java` - Create trip request
- `UpdateTripDTO.java` - Update trip request
- And more...

**Example:**
```java
@Data
public class CreateTripDTO {
    @NotBlank
    private String title;
    
    @NotBlank
    private String destination;
    
    @NotNull
    private LocalDate startDate;
    
    @NotNull
    private LocalDate endDate;
    
    private BigDecimal budget;
    
    @Min(1)
    private Integer people;
}
```

### 📁 security/
Security and authentication

**Will contain:**
- `JwtTokenProvider.java` - JWT generation and validation
- `JwtAuthenticationFilter.java` - Request authentication filter
- `UserDetailsServiceImpl.java` - User details loading
- `SecurityConfig.java` - Security configuration

**Purpose:**
- Handle JWT token creation and validation
- Implement authentication filters
- Configure security rules

### 📁 exception/
Exception handling

**Will contain:**
- `GlobalExceptionHandler.java` - Centralized exception handling
- `ResourceNotFoundException.java` - Not found exception
- `UnauthorizedException.java` - Unauthorized access
- `ValidationException.java` - Validation errors
- `ErrorResponse.java` - Error response format

**Example:**
```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException ex) {
        ErrorResponse error = new ErrorResponse(404, ex.getMessage());
        return ResponseEntity.status(404).body(error);
    }
}
```

## Development Workflow

### 1. Create Entity
```java
// model/YourEntity.java
@Entity
public class YourEntity { ... }
```

### 2. Create Repository
```java
// repository/YourRepository.java
public interface YourRepository extends JpaRepository<YourEntity, Long> { }
```

### 3. Create DTOs
```java
// dto/YourRequestDTO.java
// dto/YourResponseDTO.java
```

### 4. Create Service
```java
// service/YourService.java
@Service
public class YourService { ... }
```

### 5. Create Controller
```java
// controller/YourController.java
@RestController
@RequestMapping("/api/your-resource")
public class YourController { ... }
```

## Best Practices

1. **Layer separation** - Keep layers distinct and focused
2. **DTOs** - Use DTOs for API layer, entities for database
3. **Validation** - Validate input at DTO level with `@Valid`
4. **Error handling** - Use `@RestControllerAdvice` for global exception handling
5. **Security** - Secure endpoints with `@PreAuthorize` or `@Secured`
6. **Documentation** - Add JavaDoc comments for public methods
7. **Testing** - Write unit and integration tests

## Annotations Reference

### Entity Annotations
- `@Entity` - Mark class as JPA entity
- `@Table` - Specify table name
- `@Id` - Mark primary key
- `@GeneratedValue` - Auto-generate ID
- `@ManyToOne`, `@OneToMany` - Define relationships

### Spring Annotations
- `@RestController` - REST controller
- `@Service` - Service layer
- `@Repository` - Repository layer
- `@Configuration` - Configuration class
- `@Autowired` - Dependency injection

### Request Mapping
- `@GetMapping` - HTTP GET
- `@PostMapping` - HTTP POST
- `@PutMapping` - HTTP PUT
- `@DeleteMapping` - HTTP DELETE
- `@RequestBody` - Request body
- `@PathVariable` - URL parameter
- `@RequestParam` - Query parameter

### Validation
- `@NotNull` - Required field
- `@NotBlank` - Non-empty string
- `@Email` - Valid email
- `@Min`, `@Max` - Number range
- `@Size` - String/collection size

## Running the Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend will run on: `http://localhost:8080`

## API Testing

Use tools like:
- Postman
- Thunder Client (VS Code)
- curl
- Swagger UI (once configured)

## Related Files

- `application.properties` - Configuration file
- `pom.xml` - Maven dependencies
- `/test` - Test files
