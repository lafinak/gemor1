# VERTEX PRO - Tactical Gear E-Commerce Platform

## Overview

VERTEX PRO is a premium tactical outdoor gear e-commerce website inspired by brands like Arc'teryx LEAF/PRO, Crye Precision, and Veilance. The application presents a dark, industrial aesthetic with professional polish, showcasing tactical equipment including outerwear, packs, and accessories. The platform is built as a full-stack TypeScript application with a React frontend and Express backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with custom design tokens defined in CSS variables
- **Component Library**: shadcn/ui (New York style) with Radix UI primitives
- **Build Tool**: Vite with path aliases (@/ for client/src, @shared/ for shared)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints prefixed with /api
- **Development**: tsx for TypeScript execution, Vite dev server for HMR

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: shared/schema.ts (shared between frontend and backend)
- **Validation**: Zod with drizzle-zod for schema-to-validation integration
- **Migrations**: drizzle-kit for database migrations (output to /migrations)
- **Current Storage**: In-memory storage (MemStorage class) as default, designed for easy PostgreSQL transition

### Project Structure
```
├── client/           # React frontend
│   ├── src/
│   │   ├── components/   # UI components (custom + shadcn)
│   │   ├── pages/        # Route pages
│   │   ├── contexts/     # React contexts (ThemeContext)
│   │   ├── hooks/        # Custom hooks
│   │   └── lib/          # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data access layer
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared code (schema, types)
└── attached_assets/  # Static images
```

### Design System
- **Theme**: Light/dark mode support via ThemeContext and Tailwind's dark class
- **Typography**: Inter/Roboto for UI, Roboto Mono for technical specs
- **Colors**: CSS custom properties with HSL values for theming
- **Spacing**: Tailwind primitives (4, 8, 12, 16, 24, 32)

### Build Configuration
- **Frontend Build**: Vite outputs to dist/public
- **Backend Build**: esbuild bundles server to dist/index.cjs
- **Optimization**: Selective dependency bundling to reduce cold start times

## External Dependencies

### Core Technologies
- **PostgreSQL**: Primary database (requires DATABASE_URL environment variable)
- **Google Fonts CDN**: Inter, Roboto Mono, Geist Mono, Fira Code font families

### Key NPM Packages
- **UI**: Radix UI primitives, Lucide React icons, class-variance-authority
- **Forms**: react-hook-form with @hookform/resolvers
- **Dates**: date-fns
- **Carousel**: embla-carousel-react
- **Session**: connect-pg-simple for PostgreSQL session storage

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development
- **@replit/vite-plugin-cartographer**: Development tooling (Replit-specific)
- **drizzle-kit**: Database migration tool