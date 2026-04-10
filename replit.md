# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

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

## Artifacts

### POS System (`artifacts/pos-system`)
- **Type**: React + Vite web app (frontend-only with Clerk auth)
- **Preview path**: `/`
- **Description**: Arabic RTL Point of Sale system for fast-food restaurants
- **Auth**: Clerk authentication (Google + email) — each user has isolated data
- **Features**:
  - Google / email sign-in with Clerk auth
  - Per-user product management (CRUD) scoped by Clerk user ID in localStorage
  - Cashier view with product grid and cart sidebar
  - Category filtering (dynamic categories from products)
  - Cart with quantity controls, item removal, clear all
  - Order completion with total in SAR (ر.س)
  - Image upload (base64 in localStorage)
  - Responsive design (desktop + mobile)
  - Seeded with 5 default products per new user
- **Storage**: All data stored in `pos-products-{userId}` / `pos-cart-{userId}` in localStorage

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
