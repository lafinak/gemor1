# GEMOR Fashion - Setup & Migration Guide

This guide helps you run the GEMOR Fashion platform outside of Replit, whether locally, on GitHub Codespaces, or other hosting platforms.

## Project Overview

- **Stack**: Node.js 20, TypeScript, React 18, Express, PostgreSQL
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui
- **Backend**: Express.js with Drizzle ORM
- **Port**: 5000 (frontend and API served together)

---

## Quick Start Options

### Option 1: GitHub Codespaces (Easiest)

1. Push this repository to GitHub
2. Click "Code" > "Codespaces" > "Create codespace on main"
3. Wait for setup to complete (installs Node 20 and npm dependencies)
4. Start PostgreSQL using Docker (replace `YOUR_PASSWORD` with a secure password):
   ```bash
   docker run -d --name postgres \
     -e POSTGRES_PASSWORD=YOUR_PASSWORD \
     -e POSTGRES_DB=gemor_db \
     -p 5432:5432 postgres:16
   ```
5. Set up environment:
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```
6. Push schema and start: `npm run db:push && npm run dev`

The devcontainer includes Docker-in-Docker so you can run PostgreSQL as a container.

### Option 2: Local Development

#### Prerequisites

- Node.js 20+ 
- PostgreSQL 16+ (or use Docker)
- npm or yarn

#### Steps

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/gemor-fashion.git
cd gemor-fashion

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# 4. Start PostgreSQL (if using Docker)
docker run --name gemor-postgres \
  -e POSTGRES_PASSWORD=yourpassword \
  -e POSTGRES_DB=gemor_db \
  -p 5432:5432 \
  -d postgres:16

# 5. Push database schema
npm run db:push

# 6. Start the development server
npm run dev
```

The app will be available at `http://localhost:5000`

### Option 3: Docker Compose

Create a `docker-compose.yml`:

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/gemor_db
      - SESSION_SECRET=your_secret_here
      - NODE_ENV=production
    depends_on:
      - db
  
  db:
    image: postgres:16
    environment:
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=gemor_db
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  postgres_data:
```

Then create a `Dockerfile`:

```dockerfile
FROM node:20-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 5000
CMD ["npm", "run", "start"]
```

Run with:
```bash
docker-compose up -d
```

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `SESSION_SECRET` | Yes | Random string for session encryption |
| `PORT` | No | Server port (default: 5000) |
| `NODE_ENV` | No | `development` or `production` |

### Generating a Session Secret

```bash
# Linux/Mac
openssl rand -base64 32

# Or use Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Run production build |
| `npm run check` | TypeScript type checking |
| `npm run db:push` | Push Drizzle schema to database |

---

## Project Structure

```
├── client/               # React frontend
│   └── src/
│       ├── components/   # UI components (shadcn/ui)
│       ├── pages/        # Route pages
│       ├── contexts/     # React contexts
│       ├── hooks/        # Custom hooks
│       └── lib/          # Utilities
├── server/               # Express backend
│   ├── index.ts          # Server entry
│   ├── routes.ts         # API routes
│   ├── storage.ts        # Data layer
│   └── vite.ts           # Vite integration
├── shared/               # Shared types & schema
│   └── schema.ts         # Drizzle schema
├── attached_assets/      # Static images, PDFs
├── .devcontainer/        # GitHub Codespaces config
└── .env.example          # Environment template
```

---

## Database Setup

The project uses Drizzle ORM with PostgreSQL. The schema is defined in `shared/schema.ts`.

### Initial Setup

```bash
# Push schema to database (creates tables)
npm run db:push
```

### Using In-Memory Storage (No Database)

The app defaults to in-memory storage via `MemStorage` class. This is useful for quick testing but data won't persist between restarts.

---

## Migrating from Replit

### What you need to save:

1. **Code** - All source files (already in git)
2. **Environment variables** - Copy from Replit Secrets tab
3. **Database** - Export your PostgreSQL data if needed

### Replit-specific files to update:

- `.replit` - Can be ignored outside Replit
- `replit.md` - Project documentation, keep it
- Replit Vite plugins in `package.json` - These are dev dependencies and won't affect production

### Database Migration

If you have data in Replit's PostgreSQL:

```bash
# On Replit, export your data
pg_dump $DATABASE_URL > backup.sql

# On new server, import
psql $NEW_DATABASE_URL < backup.sql
```

---

## Deployment Options

### Vercel

1. Connect your GitHub repo to Vercel
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variables in Vercel dashboard

### Railway

1. Create new project from GitHub
2. Add PostgreSQL plugin
3. Environment variables are auto-configured
4. Deploy!

### Render

1. Create new Web Service from GitHub
2. Build command: `npm run build`
3. Start command: `npm run start`
4. Add PostgreSQL database and link

---

## Troubleshooting

### "Cannot find module" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Database connection issues
- Verify `DATABASE_URL` format: `postgresql://user:pass@host:port/dbname`
- Check if PostgreSQL is running
- Ensure firewall allows port 5432

### Port already in use
```bash
# Find process using port 5000
lsof -i :5000
# Kill it
kill -9 <PID>
```

### Vite build errors
```bash
npm run check  # Check for TypeScript errors first
```

---

## Support

For issues specific to this codebase, check:
- `replit.md` - Detailed project documentation
- `design_guidelines.md` - UI/UX design system
