# Design

## Goal

Build a minimally working interface with:

- three buttons: `Животные`, `Сотрудники`, `Автомобили`;
- input fields below the buttons;
- a backend that receives an SQL template request and executes it against Postgres;
- three runtime services: `front`, `back`, `postgres`.

## Architecture

### Front

- Plain static frontend without a framework.
- Renders the three action buttons.
- Has no extra filters or inputs.
- Sends `entity + sql` to the backend.
- Shows returned rows and the executed SQL.
- Shows all columns for the selected table.

### Back

- Node.js + Express + `pg`.
- Exposes:
  - `GET /api/health`
  - `GET /api/entities`
  - `POST /api/query`
- Holds the allowlist of valid SQL templates for the three entities.
- Rejects unknown entities or SQL text that does not match the allowlist.
- Executes parameterized queries only.
- Returns full rows and randomizes the selected rows with `ORDER BY RANDOM()`.

### Postgres

- Initializes three tables on first start:
  - `animals`
  - `employees`
  - `cars`
- Seeds demo rows so the UI works immediately.

## Query Flow

1. User clicks one of the three buttons.
2. Frontend picks the SQL template for the selected entity.
3. Backend checks that the SQL matches the stored template.
4. Backend runs the query in Postgres.
5. Postgres returns one random full row.
6. Backend returns rows and SQL text to the frontend.

## Security Boundary

This is intentionally minimal, but it still avoids direct arbitrary SQL execution:

- the browser can only submit one of three known SQL templates;
- backend validates the template text;
For production, a stricter design would remove raw SQL text from the browser entirely and pass only an entity identifier.

## Deployment

Expected host setup:

- Caddy runs on the host machine.
- Caddy routes `/api/*` to `back`.
- Caddy routes `/` to `front`.
- Postgres stays private to Docker unless direct host access is needed.

Example routing is provided in `deploy/Caddyfile.example`.
