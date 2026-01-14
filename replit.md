# GEMOR Fashion - Professional Workwear E-Commerce Platform

## Overview

GEMOR Fashion s.r.o. is a professional workwear manufacturer website based in Slovakia, serving police, rescue services, railways, and postal services across Europe. The application presents a dark, sophisticated aesthetic inspired by Arc'teryx PRO/LEAF with a minimalist design approach. The platform is built as a full-stack TypeScript application with a React frontend and Express backend.

## Company Information

- **Company**: GEMOR Fashion s.r.o.
- **Location**: Košická 44, 08001 Prešov, Slovakia
- **Specialization**: Professional workwear for police, rescue services, railways, postal services
- **Certifications**: ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, AQAP 2110 (NATO)
- **Partners**: GORE-TEX, Lectra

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
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # UI components (custom + shadcn)
│   │   ├── pages/        # Route pages
│   │   ├── contexts/     # React contexts (ThemeContext)
│   │   ├── hooks/        # Custom hooks
│   │   └── lib/          # Utilities and query client
├── server/               # Express backend
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API route definitions
│   ├── storage.ts        # Data access layer
│   └── vite.ts           # Vite dev server integration
├── shared/               # Shared code (schema, types)
├── attached_assets/      # Static images and company assets
├── .devcontainer/        # GitHub Codespaces configuration
│   └── devcontainer.json
├── .env.example          # Environment variables template
├── SETUP.md              # Migration and setup guide
├── design_guidelines.md  # UI/UX design system
└── replit.md             # This file - project documentation
```

### Key Pages
- **Home**: Hero section, featured products, technology overview
- **Products**: Product catalog with filters, Arc'teryx-style grid layout
- **Technology**: Materials & Engineering - GORE-TEX and Lectra strategic partners
- **About**: Company info, ISO certifications, production capacity, values
- **Documents**: Legal documents archive - EU Innovation Project, Quality Policy, Transport Rules
- **History**: Browsing history (placeholder)
- **Contact**: Contact information

### Design System
- **Theme**: Dark header, clean white product areas (Arc'teryx-inspired)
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

## Assets Reference

### Company Logos
- `attached_assets/gemor_*.png` - GEMOR Fashion logos
- `attached_assets/unnamed_*.jpg` - GEMOR Fashion with flags

### Partner Logos
- GORE-TEX logos (webp/png formats)
- Lectra logo
- WINDSTOPPER logo

### Certifications
- ISO 9001, 14001, 45001 logos
- EU + Slovakia flags

### Documents
- `eurofondy.txt` - EU Innovation Project details
- `politika_kvality.txt` - Quality Policy
- `prepravny-poriadok.txt` - Transport Regulations

### Product Photos
- Jacket photos and production facility images

## Portability & Migration

This project is designed to be portable and can run outside of Replit. The following files support migration to other environments:

### Configuration Files

| File | Purpose |
|------|---------|
| `.devcontainer/devcontainer.json` | GitHub Codespaces / VS Code Dev Containers configuration |
| `.env.example` | Environment variables template (copy to `.env` and fill in values) |
| `SETUP.md` | Comprehensive migration and setup guide |
| `design_guidelines.md` | UI/UX design system documentation |

### Environment Variables Required

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `SESSION_SECRET` | Yes | Random string for session encryption |
| `PORT` | No | Server port (default: 5000) |
| `NODE_ENV` | No | `development` or `production` |

### Running Outside Replit

**GitHub Codespaces:**
1. Push to GitHub
2. Open in Codespaces (uses `.devcontainer/devcontainer.json`)
3. Start PostgreSQL via Docker
4. Copy `.env.example` to `.env` and configure
5. Run `npm run db:push && npm run dev`

**Local Development:**
1. Install Node.js 20+ and PostgreSQL 16+
2. Run `npm install`
3. Configure `.env` from `.env.example`
4. Run `npm run db:push` to create tables
5. Run `npm run dev` to start

**Docker:**
See `SETUP.md` for Docker Compose configuration.

### Deployment Targets

The app can be deployed to:
- **Replit Deployments** (native, recommended)
- **Railway** - Auto-detects Node.js, add PostgreSQL plugin
- **Render** - Web Service + PostgreSQL database
- **Vercel** - Requires serverless adapter modifications
- **Fly.io** - Full container deployment

### Database Migration

To export data from Replit PostgreSQL:
```bash
pg_dump $DATABASE_URL > backup.sql
```

To import on new server:
```bash
psql $NEW_DATABASE_URL < backup.sql
```

## Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 5000) |
| `npm run build` | Build for production |
| `npm run start` | Run production build |
| `npm run check` | TypeScript type checking |
| `npm run db:push` | Push Drizzle schema to database |

## Recent Changes

- **January 2026**: Added portability files (.devcontainer, SETUP.md, .env.example) for GitHub Codespaces migration
