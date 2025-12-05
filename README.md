# SDE Intern — NestJS Backend Assignment

This repository implements a NestJS API (Postgres + TypeORM) with JWT authentication, CRUD endpoints, validation, error handling, and unit tests.

## Quick start (development)

1. Install dependencies

```bash
npm install
```

2. Copy environment variables

```bash
cp .env.example .env
# Edit .env to match your Postgres setup and JWT secret
```

3. Run the app

```bash
npm run start:dev
```

Server will be available at `http://localhost:3000`.

## Database

- Development uses `synchronize: true` for convenience. For production use migrations (`synchronize: false`).
- To run migrations (if you generate them):

```bash
npm run typeorm:migrate
```

## Tests

```bash
npm test
```

## Endpoints (summary)

- `POST /auth/login` — login with `{ username, password }` => returns `{ access_token }`.
- `POST /users` — create user (no auth required for initial signup).
- `GET /users` — list users (requires JWT Bearer token).
- `POST /items` — create item (requires JWT Bearer token).
- `GET /items` — list items (requires JWT Bearer token).

## CI

A GitHub Actions workflow (`.github/workflows/ci.yml`) is included to run unit tests on every push and PR.

## Notes for submission

1. Push the code to a GitHub repository.
2. Ensure the `README.md` contains clear run and test instructions.
3. Include sample `.env` values in `.env.example` (already present).

## Migrations (production-ready)

This project includes a TypeORM migration to create the initial tables. Migrations are required when `synchronize` is **false**.

To run the migration (ensure your `.env` points to the DB and Postgres extension `uuid-ossp` is available):
```bash
# ensure uuid-ossp extension exists
psql -h $DATABASE_HOST -U $DATABASE_USER -d $DATABASE_DB -c "CREATE EXTENSION IF NOT EXISTS "uuid-ossp";"

# run migration
npm run migration:run
```

To generate a new migration after changing entities:
```bash
npm run migration:generate -- -n YourMigrationName
```

## Example curl flows

1. Signup (create user)
```bash
curl -X POST http://localhost:3000/users -H 'Content-Type: application/json' -d '{"username":"alice","password":"password123"}'
```

2. Login
```bash
curl -X POST http://localhost:3000/auth/login -H 'Content-Type: application/json' -d '{"username":"alice","password":"password123"}'
# response: { "access_token": "..." }
```

3. Create item (replace <TOKEN> with returned access_token)
```bash
curl -X POST http://localhost:3000/items -H 'Content-Type: application/json' -H 'Authorization: Bearer <TOKEN>' -d '{"title":"My Item","description":"desc"}'
```

4. List items
```bash
curl -X GET http://localhost:3000/items -H 'Authorization: Bearer <TOKEN>'
```

## Authorization notes

- Items can only be updated or deleted by their owner or by a user with the `admin` role.
- When creating users you may set `role` to `admin` in the request body (only for testing).

## Push to GitHub (commands)

```bash
git init
git add .
git commit -m "Initial commit: NestJS backend assignment"
# create repo on GitHub (using `gh` CLI)
gh repo create your-username/sde-intern-nestjs --public --source=. --remote=origin --push
```
