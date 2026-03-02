# create-fastboot

Fastboot is a Vite-style CLI for scaffolding modern Node.js backends.

## Usage

> **Note:** The package is not yet published to npm. Use the local development instructions below.

### After publishing to npm

```bash
npm create fastboot@latest
# or
pnpm create fastboot@latest
# or
yarn create fastboot
```

### Local development (before publishing)

```bash
# 1. Install dependencies
pnpm install

# 2. Build the CLI
pnpm build

# 3. Link globally
pnpm link --global

# 4. Run from anywhere
create-fastboot my-app

# Or run directly without linking
node dist/index.js my-app
```

The CLI will prompt you to configure your project interactively:

- **Project name** — Fastboot
- **ORM** — Prisma or Drizzle
- **Database** — PostgreSQL or MongoDB
- **Auth** — Better Auth, Passport, or None
- **Package manager** — npm, pnpm, or yarn

## CLI Flags (skip prompts)

You can pass flags to skip individual prompts:

```bash
npm create fastboot@latest my-app --orm prisma --database postgres --auth better-auth --pm pnpm
```

| Flag         | Values                            |
| ------------ | --------------------------------- |
| `--orm`      | `prisma`, `drizzle`               |
| `--database` | `postgres`, `mongodb`             |
| `--auth`     | `better-auth`, `passport`, `none` |
| `--pm`       | `npm`, `pnpm`, `yarn`             |

## Available Templates

Templates are resolved by combining your ORM, database, and auth choices:

| Template                      | ORM     | Database   | Auth        |
| ----------------------------- | ------- | ---------- | ----------- |
| `prisma-postgres`             | Prisma  | PostgreSQL | None        |
| `prisma-postgres-better-auth` | Prisma  | PostgreSQL | Better Auth |
| `prisma-postgres-passport`    | Prisma  | PostgreSQL | Passport    |
| `prisma-mongodb`              | Prisma  | MongoDB    | None        |
| `drizzle-postgres`            | Drizzle | PostgreSQL | None        |
| `drizzle-mongodb`             | Drizzle | MongoDB    | None        |

## After Scaffolding

Once the CLI finishes, dependencies are installed automatically. Then:

```bash
cd my-app
cp .env.example .env   # already done automatically — update your credentials
npm run dev
```

## Requirements

- Node.js >= 18
