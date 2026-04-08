# Agent Notes

## Scope

This repository contains a minimal three-service stack:

- `front`: static HTML/CSS/JS UI with three entity buttons.
- `back`: Node.js API that validates SQL templates and queries Postgres.
- `postgres`: schema and demo data for `animals`, `employees`, and `cars`.

## Rules For Future Changes

1. Keep the three-button workflow intact unless the product requirement changes.
2. Do not allow arbitrary SQL execution from the browser.
3. If the SQL shape changes, update both the backend allowlist and the frontend rendering contract.
4. Each query should return full rows for the chosen entity and randomize row selection, not column selection.
5. Keep local development container-first. Do not add a mandatory local Node.js requirement.
6. If routing or ports change, update `design.md` and `deploy/Caddyfile.example`.

## Validation

Use this sequence after non-trivial changes:

```powershell
docker compose up --build -d
Invoke-WebRequest http://localhost:8080/api/health
Invoke-WebRequest http://localhost:8081
```

For API checks:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:8080/api/query `
  -ContentType 'application/json' `
  -Body '{"entity":"animals","sql":"SELECT \"id\", \"name\", \"species\", \"age\" FROM \"animals\" ORDER BY RANDOM() LIMIT 1;"}'
```

## Change Discipline

- Prefer small edits.
- Preserve Russian UI labels unless asked otherwise.
- Add schema changes only through files in `postgres/init`.
