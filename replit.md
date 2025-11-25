# Free Fire Player Stats Tracker

## Overview

A modern web application for tracking Free Fire player statistics with a premium gaming-themed UI. The application allows users to search for players by UID and displays comprehensive stats including kills, matches, wins, level, rank, and other performance metrics. Built with a React frontend and Express backend, featuring a neon/cyber aesthetic inspired by modern gaming interfaces.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type safety and modern component patterns
- Vite as the build tool for fast development and optimized production builds
- Wouter for lightweight client-side routing (home page and 404 fallback)
- Single-page application (SPA) architecture

**UI Component System**
- Shadcn/ui component library with Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling with custom gaming theme configuration
- Custom design system based on gaming aesthetics (neon colors, glowing effects, dark gradients)
- Typography: Orbitron for headers/stats, Rajdhani for body text, Bebas Neue for accents
- Color scheme: Dark purple/blue gradients with cyan/magenta/yellow accents
- Visual effects: Glowing borders, frosted glass (backdrop-blur), pulsing animations

**State Management**
- TanStack Query (React Query) for server state management and API caching
- Built-in React hooks for local component state
- Custom hooks for reusable logic (mobile detection, toast notifications)

**Form Handling**
- React Hook Form with Zod resolvers for type-safe form validation
- Integration with Shadcn/ui form components

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for type-safe server-side code
- Dual-mode setup: development (with Vite middleware) and production (static file serving)
- RESTful API design pattern

**API Structure**
- Single endpoint: `GET /api/player/:uid` for fetching player statistics
- Proxies requests to external Free Fire stats API (shadowgamerz.store)
- Data normalization layer to handle various response formats from external API
- Error handling for missing UIDs, API failures, and malformed responses

**Development vs Production**
- Development: Vite dev server integrated as Express middleware with HMR
- Production: Pre-built static files served from Express
- Environment-aware configuration using NODE_ENV

### Data Storage Solutions

**Current Implementation**
- In-memory storage using Map data structures (MemStorage class)
- User schema defined but not actively used in current player stats flow
- No persistent database connection in active use

**Database Configuration (Ready for Future Use)**
- Drizzle ORM configured for PostgreSQL
- Neon Database serverless driver ready for integration
- Schema defined in shared/schema.ts with user model
- Migration system configured via drizzle-kit
- Schema includes: users table with id, username, password fields

**Data Models**
- Player schema with Zod validation for runtime type checking
- Flexible field mapping to handle varying API response structures
- Fields: uid, name, level, country, region, kills, matches, wins, rank, tier, guild, etc.

### Authentication and Authorization

**Current State**
- Authentication infrastructure defined but not implemented in active features
- User model exists with username/password fields
- Session management dependencies installed (connect-pg-simple)
- No authentication required for player stats lookup (public API)

**Prepared Capabilities**
- Schema supports user registration/login workflows
- Password storage structure in place (would need hashing implementation)
- Session store configuration ready for PostgreSQL

### External Dependencies

**Third-Party APIs**
- Free Fire Player Stats API: `https://info.shadowgamerz.store/info?uid={uid}`
- Provides player information, statistics, and game performance data
- No authentication required for API access

**UI Libraries**
- Radix UI: Comprehensive set of accessible component primitives (dialogs, dropdowns, tooltips, etc.)
- Tailwind CSS: Utility-first CSS framework
- Class Variance Authority (CVA): Utility for managing component variants
- Lucide React: Icon library for UI elements
- React Icons: Additional icons (social media icons: YouTube, Instagram, WhatsApp, Telegram, X)

**Fonts (Google Fonts)**
- Orbitron: Primary display font for headers and stats
- Rajdhani: Secondary font for body text
- Bebas Neue: Accent font for impact text

**Development Tools**
- Replit-specific plugins for development workflow (error overlay, cartographer, dev banner)
- TypeScript for type checking across the stack
- ESBuild for production backend bundling

**Database & ORM**
- Drizzle ORM: Type-safe database queries
- @neondatabase/serverless: PostgreSQL client optimized for serverless environments
- Drizzle-Zod: Schema validation integration

**State Management & Data Fetching**
- TanStack Query: Server state management, caching, and synchronization
- Automatic refetching, cache invalidation, and loading states

**Form & Validation**
- React Hook Form: Form state management
- Zod: Schema validation and type inference
- @hookform/resolvers: Integration between React Hook Form and Zod

**Routing**
- Wouter: Minimal client-side router (lightweight alternative to React Router)

**Design System Decisions**
- Gaming-first aesthetic prioritizing visual impact and modern gaming UI patterns
- Dark theme as primary (no light mode toggle currently)
- Neon glow effects using CSS box-shadow and backdrop-filter
- Responsive design with mobile-first breakpoints
- Component library approach for maintainability and consistency