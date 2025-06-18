# Marrakech Café & Apartment Booking Website

A luxurious red and black themed website for Moroccan café reservations and luxury apartment bookings.

## Features

- **Dual Booking System**: Café table reservations and luxury apartment bookings
- **Luxurious Design**: Red and black theme with gradient effects and glow animations
- **Arabic Cultural Elements**: Calligraphy and Moroccan aesthetic
- **Responsive Design**: Mobile-first approach with smooth animations
- **Interactive Elements**: Floating cube navigation and hover effects
- **Form Validation**: Real-time validation with error handling
- **Modern Tech Stack**: React, TypeScript, Express.js, Tailwind CSS

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:5000`

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── lib/           # Utility functions
│   │   └── hooks/         # Custom React hooks
├── server/                # Backend Express server
├── shared/                # Shared types and schemas
└── package.json          # Dependencies and scripts
```

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Express.js, TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Validation**: Zod schemas
- **State Management**: TanStack React Query
- **Build Tool**: Vite

## Key Features

### Design Elements
- Black-to-white gradient MARRAKECH title
- Luxury red glow effects on cards and buttons
- Floating animated cube navigation
- Arabic calligraphy integration
- Steam animation effects

### Booking System
- Café table reservations with date/time selection
- Luxury apartment bookings with guest management
- Form validation and error handling
- Toast notifications for user feedback

### Responsive Features
- Mobile-first design approach
- Smooth scroll navigation
- Hover animations and transitions
- Professional loading states

## Development

The application uses modern development practices:
- TypeScript for type safety
- ESLint and Prettier for code quality
- Hot reload for development
- Production-ready build process

## Deployment

The project is configured for deployment on Replit with:
- Automatic build process
- Environment variable support
- Production optimizations