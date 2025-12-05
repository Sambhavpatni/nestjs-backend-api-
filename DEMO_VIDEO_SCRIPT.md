Demo video script — NestJS Backend Assignment
===========================================

Length: ~3-4 minutes

1. Intro (10s)
- "Hi, I'm <Your Name>. This demo shows the NestJS backend I built for the SDE Intern assignment: JWT auth, PostgreSQL with TypeORM (migrations), CRUD endpoints, validation, and tests."

2. Run locally (30s)
- Show terminal: `npm install`, `cp .env.example .env`, create DB, enable uuid-ossp, `npm run migration:run`, `npm run start:dev`.
- Show server starting log `Server running on http://localhost:3000`.

3. Walkthrough endpoints (90s)
- Use Postman or curl to create a user (`POST /users`).
- Login (`POST /auth/login`) and show returned access token.
- Create an item (`POST /items`) with Bearer token; show response.
- List items (`GET /items`) and show owner is the created user.
- Demonstrate update/delete blocked for other users (optional).

4. Tests & CI (30s)
- Run `npm test` and show passing tests.
- Show `.github/workflows/ci.yml` in repo and explain it runs tests and migrations on push/PR.

5. Closing (10s)
- "Repository link is in the description. Thank you!"
