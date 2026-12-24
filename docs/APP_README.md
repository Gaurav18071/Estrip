# App Directory

This directory contains all Next.js App Router pages and layouts.

## Structure

```
app/
├── page.tsx                 # Home page (/)
├── layout.tsx               # Root layout
├── globals.css              # Global styles
├── discover/
│   └── page.tsx            # Discover page (/discover)
├── trip-planner/
│   └── page.tsx            # Trip Planner (/trip-planner)
├── safety/
│   └── page.tsx            # Safety page (/safety)
├── community/
│   └── page.tsx            # Community page (/community)
├── about/
│   └── page.tsx            # About page (/about)
└── README.md               # This file
```

## Pages Overview

### Home Page (`/`)
**File:** `page.tsx`

The main landing page featuring:
- Animated hero section with typewriter effect
- Weather and currency widgets
- Agent booking section
- Quick trip planner form
- Travel services grid
- Cultural events showcase
- Traveler community hub

### Discover Page (`/discover`)
**File:** `discover/page.tsx`

Destination discovery with:
- Smart filters (weather, safety, budget, trip type)
- Category browsing (Adventure, Beaches, Cultural, etc.)
- Trending destinations grid
- AI recommendation section

### Trip Planner (`/trip-planner`)
**File:** `trip-planner/page.tsx`

AI-powered trip planning tool:
- Comprehensive trip input form
- Budget slider and date pickers
- AI-generated itinerary results
- Hotel, weather, safety, and attraction recommendations
- Save, download, and regenerate options

### Safety Page (`/safety`)
**File:** `safety/page.tsx`

Women safety features:
- Emergency SOS button
- Safety dashboard (location, weather, tips)
- Emergency contacts quick-dial
- Nearby safe zones map
- Verified female tour guides
- Safety tips and guidelines

### Community Page (`/community`)
**File:** `community/page.tsx`

Travel community and social features:
- Create post interface
- Community feed with posts
- Like, comment, share functionality
- User profiles and avatars
- Photo sharing

### About Page (`/about`)
**File:** `about/page.tsx`

Platform information:
- Mission statement
- Key features showcase
- Statistics and achievements
- Team information
- Call-to-action section

## Root Layout (`layout.tsx`)

The root layout wraps all pages and includes:
- HTML and body tags
- Metadata configuration
- Navbar component
- Footer component
- Floating action buttons
- Global font configuration

## Global Styles (`globals.css`)

Contains:
- Tailwind CSS imports
- Custom CSS classes
- Global styling rules
- Typography settings
- Color utilities

## Routing

Next.js App Router uses file-based routing:

| URL Path | File Location | Description |
|----------|---------------|-------------|
| `/` | `page.tsx` | Home page |
| `/discover` | `discover/page.tsx` | Destination discovery |
| `/trip-planner` | `trip-planner/page.tsx` | Trip planning tool |
| `/safety` | `safety/page.tsx` | Safety features |
| `/community` | `community/page.tsx` | Community feed |
| `/about` | `about/page.tsx` | About platform |

## Page Component Structure

Each page follows this structure:

```tsx
export default function PageName() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page content */}
    </div>
  );
}
```

## Metadata

Configure page metadata in each `page.tsx`:

```tsx
export const metadata = {
  title: 'Page Title - EStrip',
  description: 'Page description',
};
```

## Client vs Server Components

- **Server Components** (default) - For static content and data fetching
- **Client Components** (`'use client'`) - For interactivity and state

Most pages use `'use client'` directive for form handling and state management.

## Adding New Pages

To add a new page:

1. Create a new directory: `app/your-page/`
2. Add `page.tsx` inside the directory
3. Export default function component
4. Add link in Navbar component
5. Test the route: `/your-page`

Example:
```tsx
// app/new-page/page.tsx
export default function NewPage() {
  return (
    <div>
      <h1>New Page</h1>
    </div>
  );
}
```

## Navigation

Use Next.js `Link` component for navigation:

```tsx
import Link from 'next/link';

<Link href="/discover">Discover</Link>
```

## Best Practices

1. **Keep pages focused** - Each page should have a clear purpose
2. **Extract components** - Move reusable UI to `/components`
3. **Use TypeScript** - Type your props and state
4. **Responsive design** - Test on mobile, tablet, desktop
5. **Accessibility** - Use semantic HTML and ARIA labels
6. **Performance** - Optimize images with `next/image`
7. **SEO** - Add proper metadata to each page

## Related Directories

- `/components` - Reusable React components
- `/services` - API service functions
- `/types` - TypeScript type definitions
- `/lib` - Utility functions
