# Services Directory

This directory contains API service functions for communicating with the backend.

## Structure

```
services/
├── api.ts           # Main API client and utility functions
└── README.md        # This file
```

## Main API Client (`api.ts`)

The `api.ts` file provides a centralized API client for making HTTP requests to the Spring Boot backend.

### Features

- **Base configuration** - Centralized API URL
- **Token handling** - Automatic JWT token inclusion
- **Error handling** - Consistent error responses
- **Type safety** - Generic TypeScript types

### API Client Usage

```typescript
import { api } from '@/services/api';

// GET request
const data = await api.get<ResponseType>('/endpoint', token);

// POST request
const result = await api.post<ResponseType>('/endpoint', payload, token);

// PUT request
const updated = await api.put<ResponseType>('/endpoint', payload, token);

// DELETE request
const deleted = await api.delete<ResponseType>('/endpoint', token);
```

## Environment Configuration

The API base URL is configured in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

## Creating Service Functions

For better organization, create specific service files for different features:

### Example: Trip Service

```typescript
// services/trip.service.ts
import { api } from './api';
import { Trip, CreateTripRequest } from '@/types';

export const tripService = {
  // Get all trips for a user
  getAllTrips: (token: string) =>
    api.get<Trip[]>('/trips', token),

  // Get single trip by ID
  getTripById: (id: string, token: string) =>
    api.get<Trip>(`/trips/${id}`, token),

  // Create new trip
  createTrip: (data: CreateTripRequest, token: string) =>
    api.post<Trip>('/trips', data, token),

  // Update trip
  updateTrip: (id: string, data: Partial<CreateTripRequest>, token: string) =>
    api.put<Trip>(`/trips/${id}`, data, token),

  // Delete trip
  deleteTrip: (id: string, token: string) =>
    api.delete(`/trips/${id}`, token),
};
```

### Example: Auth Service

```typescript
// services/auth.service.ts
import { api } from './api';
import { LoginRequest, RegisterRequest, AuthResponse } from '@/types';

export const authService = {
  // User login
  login: (credentials: LoginRequest) =>
    api.post<AuthResponse>('/auth/login', credentials),

  // User registration
  register: (data: RegisterRequest) =>
    api.post<AuthResponse>('/auth/register', data),

  // Refresh token
  refreshToken: (token: string) =>
    api.post<AuthResponse>('/auth/refresh', {}, token),

  // Logout
  logout: (token: string) =>
    api.post('/auth/logout', {}, token),
};
```

### Example: User Service

```typescript
// services/user.service.ts
import { api } from './api';
import { User, UpdateProfileRequest } from '@/types';

export const userService = {
  // Get current user profile
  getProfile: (token: string) =>
    api.get<User>('/user/profile', token),

  // Update user profile
  updateProfile: (data: UpdateProfileRequest, token: string) =>
    api.put<User>('/user/profile', data, token),

  // Upload profile picture
  uploadAvatar: (file: File, token: string) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post<{ url: string }>('/user/avatar', formData, token);
  },
};
```

## Using Services in Components

```tsx
'use client';

import { useState, useEffect } from 'react';
import { tripService } from '@/services/trip.service';
import { Trip } from '@/types';

export default function MyTripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const data = await tripService.getAllTrips(token);
        setTrips(data);
      }
    } catch (error) {
      console.error('Error loading trips:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {loading ? 'Loading...' : trips.map(trip => (
        <div key={trip.id}>{trip.title}</div>
      ))}
    </div>
  );
}
```

## Error Handling

The API client throws errors that can be caught and handled:

```typescript
try {
  const data = await api.get('/endpoint', token);
  // Success
} catch (error) {
  if (error instanceof Error) {
    console.error('API Error:', error.message);
    // Show error to user
  }
}
```

## Authentication Token

Store and retrieve JWT token:

```typescript
// Store token after login
localStorage.setItem('token', authResponse.token);

// Retrieve token for API calls
const token = localStorage.getItem('token');

// Remove token on logout
localStorage.removeItem('token');
```

## API Endpoints Reference

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/logout` - Logout user

### Trips
- `GET /api/trips` - Get all trips
- `POST /api/trips` - Create trip
- `GET /api/trips/{id}` - Get trip by ID
- `PUT /api/trips/{id}` - Update trip
- `DELETE /api/trips/{id}` - Delete trip

### Itineraries
- `GET /api/trips/{tripId}/itineraries` - Get itineraries
- `POST /api/trips/{tripId}/itineraries` - Create itinerary
- `PUT /api/itineraries/{id}` - Update itinerary
- `DELETE /api/itineraries/{id}` - Delete itinerary

### Expenses
- `GET /api/trips/{tripId}/expenses` - Get expenses
- `POST /api/trips/{tripId}/expenses` - Add expense
- `PUT /api/expenses/{id}` - Update expense
- `DELETE /api/expenses/{id}` - Delete expense

## Best Practices

1. **Type safety** - Use TypeScript generics for responses
2. **Error handling** - Always wrap API calls in try-catch
3. **Token management** - Store tokens securely
4. **Loading states** - Show loading indicators during API calls
5. **Retry logic** - Implement retry for failed requests
6. **Request cancellation** - Cancel requests on component unmount
7. **Caching** - Consider caching frequently accessed data

## Future Enhancements

- [ ] Add request interceptors
- [ ] Implement retry logic
- [ ] Add request caching
- [ ] WebSocket support for real-time features
- [ ] File upload helpers
- [ ] Request cancellation
- [ ] Rate limiting handling

## Related Files

- `/types/index.ts` - TypeScript type definitions
- `.env.local` - Environment variables
- `/app` - Pages that use these services
