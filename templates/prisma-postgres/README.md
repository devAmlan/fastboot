# __PROJECT_NAME__

A Node.js backend scaffolded with [Fastboot](https://github.com/fastboot-cli) using Express, Prisma, and PostgreSQL.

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
