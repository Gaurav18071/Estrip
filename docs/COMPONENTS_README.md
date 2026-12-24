# Components Directory

This directory contains all reusable React components for the EStrip frontend application.

## Structure

```
components/
├── layout/          # Layout components (Navbar, Footer, etc.)
├── home/            # Home page specific components
├── modals/          # Modal components (Translator, Chatbot, etc.)
└── README.md        # This file
```

## Component Categories

### Layout Components (`layout/`)
Components that are used across multiple pages for consistent layout and navigation.

- **Navbar.tsx** - Main navigation bar with responsive design
- **Footer.tsx** - Site footer with links and information
- **FloatingButtons.tsx** - Floating action buttons (Translator, Chatbot, Safety)

### Home Components (`home/`)
Components specific to the home page.

- **Hero.tsx** - Hero section with animated typewriter effect
- **WeatherCurrencyWidgets.tsx** - Live weather and currency widgets
- **AgentBooking.tsx** - Travel agent booking section
- **TripPlannerSection.tsx** - Quick trip planning form
- **Services.tsx** - Travel services grid display
- **CultureEvents.tsx** - Cultural events showcase
- **TravelerHub.tsx** - Community experiences section

### Modal Components (`modals/`)
Overlay components that appear on top of the main content.

- **TranslatorModal.tsx** - Multi-language translator interface
- **ChatbotModal.tsx** - AI travel assistant chat interface

## Component Guidelines

### Creating New Components

1. **Use TypeScript** - All components should be `.tsx` files
2. **Use functional components** - Avoid class components
3. **Props typing** - Define interfaces for component props
4. **Client components** - Use `'use client'` directive for components with interactivity
5. **Naming convention** - Use PascalCase for component files and exports

### Example Component Structure

```tsx
'use client';

import { useState } from 'react';

interface MyComponentProps {
  title: string;
  onAction?: () => void;
}

export default function MyComponent({ title, onAction }: MyComponentProps) {
  const [state, setState] = useState(false);

  return (
    <div className="...">
      <h2>{title}</h2>
      {/* Component content */}
    </div>
  );
}
```

### Styling

- Use **Tailwind CSS** classes for styling
- Follow the existing color scheme:
  - Primary: `blue-600`
  - Secondary: `purple-600`
  - Safety: `red-600`
  - Success: `green-600`
- Use responsive classes: `md:`, `lg:`, etc.

### Best Practices

1. **Keep components small** - Single responsibility principle
2. **Reusability** - Make components generic when possible
3. **Accessibility** - Use semantic HTML and ARIA labels
4. **Performance** - Avoid unnecessary re-renders
5. **State management** - Use React hooks (useState, useEffect)
6. **Props validation** - Use TypeScript interfaces
7. **Comments** - Add comments for complex logic

## Import Example

```tsx
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/home/Hero';
import TranslatorModal from '@/components/modals/TranslatorModal';
```

## Adding New Components

When adding a new component:

1. Determine which category it belongs to
2. Create the component file in the appropriate directory
3. Export it as default
4. Document its props with TypeScript interfaces
5. Update this README if adding a new category

## Component State

- **Local state** - Use `useState` for component-specific state
- **Shared state** - Consider Context API or props drilling
- **Server state** - Use API calls from `services/` directory

## Related Directories

- `/app` - Next.js pages that use these components
- `/services` - API service functions
- `/types` - TypeScript type definitions
- `/lib` - Utility functions
