# __PROJECT_NAME__

A Node.js backend scaffolded with [Fastboot](https://github.com/fastboot-cli) using Express, Prisma, PostgreSQL, and Better Auth.

## Getting Started

1. Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

2. Generate Prisma client and run migrations:

```bash
npm run prisma:generate
npm run prisma:migrate
```

3. Start the dev server:

```bash
npm run dev
```

The server runs at `http://localhost:3000`.

## Authentication

This project uses [Better Auth](https://www.better-auth.com) with email and password authentication.

Auth routes are automatically mounted at `/api/auth/*`:

- `POST /api/auth/sign-up/email` — Register a new user
- `POST /api/auth/sign-in/email` — Sign in
- `POST /api/auth/sign-out` — Sign out
- `GET /api/auth/get-session` — Get current session

## Protected Routes

Routes under `/api` can be protected using the `requireAuth` middleware. An example is included:

- `GET /api/me` — Returns the authenticated user

## Health Check

- `GET /health` — Returns `{ "status": "ok" }`

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled output |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Run database migrations |
