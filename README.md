# NestJS + Cloudflare Workers + Prisma D1 (Simple CRUD)

A clean, minimalist template microservice built with **NestJS**, **Prisma ORM** (`@prisma/adapter-d1`), and **Cloudflare Workers** with **Cloudflare D1 (SQLite)**.

## Features
- **NestJS** running on Cloudflare Workers (via `cloudflare:node`'s `httpServerHandler`).
- **Prisma ORM** with Cloudflare D1 adapter (`@prisma/adapter-d1`) and WASM engine.
- **Simple CRUD** for `Item` entity (`title`, `description`, `completed`).
- **API Documentation** via Swagger & Scalar (`/reference`).

## Getting Started

### Installation
```bash
pnpm install
pnpm prisma:generate
```

### Local Development
1. Create local D1 database via Wrangler:
```bash
npx wrangler d1 create app-db
```
2. Apply migrations locally:
```bash
pnpm prisma:migrate
```
3. Run dev server:
```bash
pnpm dev
```
