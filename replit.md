# DripDen - E-Commerce Platform

## Overview

DripDen is a modern Gen-Z aesthetic e-commerce web application focused on local streetwear and fashion discovery. The platform features a shop-centric model where users browse "shop cards" representing local fashion stores, then explore products within each shop. Built with a React frontend, Express backend, PostgreSQL database (via Neon), and Firebase Authentication.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Routing**
- React 18+ with TypeScript for type-safe component development
- Wouter for lightweight client-side routing (instead of React Router)
- Vite as the build tool and development server

**UI Layer**
- shadcn/ui component library with Radix UI primitives for accessibility
- Tailwind CSS v4 (via `@tailwindcss/vite`) for utility-first styling
- Dark/light theme support via `next-themes`
- Framer Motion for smooth animations and transitions
- Custom design system with Gen-Z aesthetic: neons, gradients, glassmorphism

**State Management**
- TanStack Query (React Query) for server state management and caching
- Context API for shared UI state (ShopContext for filters, AuthContext for user state)
- No global state management library - relies on React Query's built-in caching

**Data Fetching Pattern**
- Custom `apiCall` function that automatically attaches Firebase auth tokens to requests
- React Query hooks for declarative data fetching with automatic refetching and caching
- Optimistic updates for cart operations

### Backend Architecture

**Server Framework**
- Express.js with TypeScript running on Node.js
- ESM modules (type: "module" in package.json)
- Custom middleware for request logging and JSON body parsing

**Development Setup**
- Vite middleware mode for HMR during development
- Single server handles both API routes and static file serving
- Custom error overlay via Replit plugins

**API Design**
- RESTful endpoints following `/api/*` pattern
- Authentication middleware for protected routes
- Optional authentication middleware for public routes that benefit from user context

**Session & Authentication Middleware**
- Firebase Admin SDK for token verification on the backend
- Custom `authMiddleware` that verifies Firebase ID tokens from Authorization headers
- `optionalAuth` middleware for routes that work with or without authentication

### Database Architecture

**ORM & Schema**
- Drizzle ORM for type-safe database operations
- PostgreSQL via Neon Serverless (with WebSocket support)
- Schema defined in TypeScript with Drizzle's type inference

**Database Tables**
1. **shops** - Store information including name, description, owner, branding assets, ratings, and verification status
2. **products** - Product catalog with relationships to shops, including images, sizes, colors, pricing
3. **cart_items** - User shopping carts with product references, quantities, and selected variants

**Data Validation**
- Zod schemas generated from Drizzle schema via `drizzle-zod`
- Runtime validation on API endpoints before database operations

**Seed Data**
- Storage layer includes `seedData()` method for development/testing
- Mock data defines shops and products with realistic Gen-Z streetwear aesthetic

### Authentication & Authorization

**Firebase Authentication**
- Email/password authentication
- Google OAuth provider
- Client-side: Firebase JS SDK manages auth state
- Server-side: Firebase Admin SDK verifies ID tokens

**User Context Flow**
1. User authenticates via Firebase on client
2. Client receives ID token
3. ID token sent in Authorization header for API requests
4. Server middleware verifies token and extracts user ID
5. User ID used for cart operations and personalization

**User Types**
- Buyers (default user type)
- Shop owners (future feature - mentioned in prompt but not fully implemented)

### External Dependencies

**Authentication & Identity**
- Firebase Authentication (client SDK + Admin SDK)
- Google OAuth integration

**Database**
- Neon Serverless PostgreSQL
- Connection pooling via `@neondatabase/serverless`
- WebSocket support for serverless environments

**UI Component Libraries**
- Radix UI primitives (40+ components)
- shadcn/ui component system
- Lucide React for icons
- embla-carousel for image galleries

**Form Handling**
- React Hook Form for form state management
- Hookform/resolvers with Zod for validation

**Development Tools**
- Replit-specific plugins for development experience
- Vite plugins for runtime error overlay and dev tooling
- TSX for TypeScript execution in development

**Asset Management**
- Static assets served from `attached_assets` directory
- Image references use Vite's asset importing
- Mock images for shops and products during development