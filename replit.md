# Workspace

## Overview

pnpm workspace monorepo using TypeScript. The primary artifact is the **Visa Support Bangladesh (VSB)** website — a visa consultancy website with full blog CMS and admin panel.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## VSB Website

### Frontend (artifacts/vsb-website)
- React + Vite + Tailwind CSS + shadcn/ui
- Framer Motion animations
- Bangladesh flag colors: green (#2d7a4b) and red (#c62b2b)
- Bangla/English language toggle via LanguageContext
- Pages: Home, /blog, /blog/:id, /admin, /admin/blog/new, /admin/blog/:id/edit

### Backend (artifacts/api-server)
- Express 5 REST API
- Blog CRUD: GET/POST /api/blog-posts, GET/PATCH/DELETE /api/blog-posts/:id
- GET /api/blog-posts/:id/related — suggests 3 related posts

### Database Schema (lib/db/src/schema/blogPosts.ts)
- `blog_posts` table: id, title, title_bn, slug (unique), excerpt, excerpt_bn, content, content_bn, category, image_url, author, published, published_at, created_at, updated_at

### Admin Panel
- URL: /admin
- Password: vsb2025admin
- Features: list all posts, create, edit, delete, publish/unpublish toggle

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
