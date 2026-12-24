# Types Directory

This directory contains TypeScript type definitions and interfaces used throughout the application.

## Structure

```
types/
├── index.ts         # All type definitions
└── README.md        # This file
```

## Type Categories

The `index.ts` file contains organized type definitions for:

### 1. User Types
```typescript
User              // User profile information
AuthResponse      // Authentication response with token
LoginRequest      // Login credentials
RegisterRequest   // Registration data
```

### 2. Trip Types
```typescript
Trip              // Trip information
Itinerary         // Daily itinerary
Activity          // Activity within itinerary
Location          // Geographic location data
```

### 3. Expense Types
```typescript
Expense           // Expense tracking information
```

### 4. Safety Types
```typescript
EmergencyContact  // Emergency contact information
SOSAlert          // SOS alert data
```

### 5. Destination Types
```typescript
Destination       // Destination information
```

### 6. Review Types
```typescript
Review            // User reviews and ratings
```

### 7. Weather Types
```typescript
Weather           // Current weather data
WeatherForecast   // Weather forecast data
```

### 8. Currency Types
```typescript
CurrencyConversion // Currency exchange data
```

## Using Types

Import types in your components:

```typescript
import { User, Trip, Expense } from '@/types';

// Use in component
const [user, setUser] = useState<User | null>(null);
const [trips, setTrips] = useState<Trip[]>([]);
```

## Type Examples

### User Type
```typescript
interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  profileImage?: string;
  createdAt: string;
}
```

### Trip Type
```typescript
interface Trip {
  id: string;
  userId: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget?: number;
  currency: string;
  status: 'planned' | 'ongoing' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}
```

## Adding New Types

When adding new types:

1. Open `index.ts`
2. Add your interface or type
3. Add comments for documentation
4. Group related types together
5. Export the type

Example:
```typescript
// Booking Types
export interface Booking {
  id: string;
  userId: string;
  type: 'hotel' | 'flight' | 'cab';
  details: string;
  amount: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}
```

## Type Utilities

### Optional Fields
Use `?` for optional properties:
```typescript
interface User {
  id: string;
  email: string;
  phoneNumber?: string;  // Optional
}
```

### Union Types
For fields with specific values:
```typescript
interface Trip {
  status: 'planned' | 'ongoing' | 'completed' | 'cancelled';
}
```

### Partial Types
Make all properties optional:
```typescript
type UpdateUserRequest = Partial<User>;
```

### Pick Types
Select specific properties:
```typescript
type UserBasicInfo = Pick<User, 'id' | 'email' | 'firstName' | 'lastName'>;
```

### Omit Types
Exclude specific properties:
```typescript
type UserWithoutId = Omit<User, 'id'>;
```

## Request/Response Types

### Request Types
Data sent to the backend:
```typescript
export interface CreateTripRequest {
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget?: number;
  people: number;
}
```

### Response Types
Data received from the backend:
```typescript
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
```

## Enum Types

For fixed sets of values:
```typescript
export enum TripStatus {
  PLANNED = 'planned',
  ONGOING = 'ongoing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export enum UserRole {
  USER = 'user',
  GUIDE = 'guide',
  ADMIN = 'admin'
}
```

## Type Guards

Create type guard functions for runtime checks:
```typescript
export function isUser(obj: any): obj is User {
  return obj && typeof obj.id === 'string' && typeof obj.email === 'string';
}
```

## Component Props Types

Define props interfaces for components:
```typescript
export interface CardProps {
  title: string;
  description: string;
  imageUrl?: string;
  onClick?: () => void;
}
```

## Form Types

Types for form data:
```typescript
export interface TripFormData {
  destination: string;
  startDate: string;
  endDate: string;
  people: number;
  type: 'leisure' | 'adventure' | 'cultural' | 'family';
  budget: number;
}
```

## Best Practices

1. **Descriptive names** - Use clear, self-documenting names
2. **Comments** - Add comments for complex types
3. **Reusability** - Create generic types when possible
4. **Consistency** - Follow naming conventions
5. **Organization** - Group related types together
6. **Validation** - Consider using Zod or Yup for runtime validation
7. **Documentation** - Document non-obvious type choices

## Type Safety Benefits

- **Compile-time errors** - Catch errors before runtime
- **IntelliSense** - Better autocomplete in IDEs
- **Refactoring** - Easier to refactor with confidence
- **Documentation** - Types serve as documentation
- **Maintainability** - Easier to maintain large codebases

## Common Patterns

### Nullable Types
```typescript
user: User | null
```

### Array Types
```typescript
trips: Trip[]
// or
trips: Array<Trip>
```

### Promise Types
```typescript
async function getUser(): Promise<User> {
  // ...
}
```

### Generic Types
```typescript
interface ApiResponse<T> {
  data: T;
  status: number;
}

const response: ApiResponse<User> = await fetchUser();
```

## Related Files

- `/services` - API services that use these types
- `/app` - Pages that use these types
- `/components` - Components that use these types
