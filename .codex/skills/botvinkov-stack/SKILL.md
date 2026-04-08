---
name: botvinkov-stack
description: Use when working in the Botvinkov repository on the minimal front/back/postgres stack, SQL allowlist queries, Docker Compose wiring, or deployment docs. Read agent.md and design.md first, preserve the three-entity flow, and verify changes through the container workflow.
---

# Botvinkov Stack

## Start Here

1. Read `agent.md`.
2. Read `design.md`.
3. Keep the service split as `front`, `back`, `postgres`.

## Working Rules

- The browser may send only known SQL templates for `animals`, `employees`, and `cars`.
- Each backend query should return one random full row for the chosen entity.
- The backend must remain the trust boundary and keep parameterized execution.
- Keep the UI labels in Russian unless the task says otherwise.
- If ports, routes, or deployment shape change, update `deploy/Caddyfile.example`.

## Validation

Run:

```powershell
docker compose up --build -d
Invoke-WebRequest http://localhost:8080/api/health
Invoke-WebRequest http://localhost:8081
```

For a direct API check, use:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:8080/api/query `
  -ContentType 'application/json' `
  -Body '{"entity":"animals","sql":"SELECT \"id\", \"name\", \"species\", \"age\" FROM \"animals\" ORDER BY RANDOM() LIMIT 1;"}'
```
