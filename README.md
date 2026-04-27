# Visa Support Bangladesh (VSB)

A full-stack visa consultancy website built with React + Vite (frontend) and Express + PostgreSQL (backend).

## Project Structure

```
├── artifacts/
│   ├── vsb-website/        # React + Vite frontend
│   └── api-server/         # Express API server
├── lib/
│   ├── db/                 # Drizzle ORM + PostgreSQL schema
│   ├── api-spec/           # OpenAPI specification
│   ├── api-zod/            # Auto-generated Zod validators
│   └── api-client-react/   # Auto-generated React Query hooks
```

## Features

- Bilingual (English / Bangla) with live toggle
- Dynamic blog with admin CRUD panel
- Per-post & global promotional ad banners
- Full site content editor (logo, hero, contact, all text)
- Mobile responsive with sticky header
- Bangladesh flag color scheme (green/red/white)

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, shadcn/ui, TanStack Query, Wouter
- **Backend**: Express.js, Drizzle ORM, PostgreSQL, Zod
- **Monorepo**: pnpm workspaces

---

## Cloudflare Pages Deployment (Frontend Only)

### Build Settings in Cloudflare Pages

| Setting | Value |
|---|---|
| Framework preset | None |
| Build command | `npm install -g pnpm && pnpm install && pnpm --filter @workspace/vsb-website exec vite build --config vite.cloudflare.config.ts` |
| Build output directory | `artifacts/vsb-website/dist` |
| Root directory | `/` |
| Node.js version | `18` |

### Environment Variables (Cloudflare Pages)

Set these in your Cloudflare Pages dashboard under **Settings → Environment Variables**:

| Variable | Value | Description |
|---|---|---|
| `VITE_API_URL` | `https://your-api-server.com` | URL of your deployed API server |
| `NODE_VERSION` | `18` | Node.js version |

### API Server Deployment

The Express API server requires a separate host with PostgreSQL support.
Recommended options: **Railway**, **Render**, **Fly.io**, or any VPS.

Set these environment variables on your API server host:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `SESSION_SECRET` | Random secret for sessions |
| `PORT` | Port to listen on (usually auto-set by host) |

### Steps to Deploy

1. **Deploy the API server** on Railway/Render/Fly.io  
   - Connect this GitHub repo  
   - Set root directory to `artifacts/api-server`  
   - Set build command: `pnpm install && pnpm run build`  
   - Set start command: `pnpm run start`

2. **Deploy the frontend** on Cloudflare Pages  
   - Connect this GitHub repo  
   - Use the build settings from the table above  
   - Set `VITE_API_URL` to your API server URL

---

## Local Development

```bash
# Install dependencies
pnpm install

# Push database schema
pnpm --filter @workspace/db run push

# Start API server
pnpm --filter @workspace/api-server run dev

# Start frontend (in another terminal)
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/vsb-website run dev
```

## Admin Panel

Visit `/admin` on your deployed site. Default password: change in the API server environment.
