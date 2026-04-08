const cors = require("cors");
const express = require("express");

const db = require("./db");
const { ENTITY_CONFIG, buildSql } = require("./sqlTemplates");

const app = express();
const port = Number(process.env.PORT || 8080);

app.use(cors());
app.use(express.json());

app.get("/api/health", async (_req, res) => {
  try {
    await db.query("SELECT 1;");
    res.json({ status: "ok" });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

app.get("/api/entities", (_req, res) => {
  res.json({
    entities: Object.entries(ENTITY_CONFIG).map(([key, value]) => ({
      key,
      label: value.label,
      sql: buildSql(value)
    }))
  });
});

app.post("/api/query", async (req, res) => {
  const { entity, sql } = req.body || {};
  const template = ENTITY_CONFIG[entity];

  if (!template) {
    return res.status(400).json({ message: "Неизвестная сущность." });
  }

  const runtimeSql = buildSql(template);

  if (sql !== runtimeSql) {
    return res.status(400).json({ message: "SQL-шаблон не разрешен." });
  }

  try {
    const result = await db.query(runtimeSql);

    return res.json({
      entity,
      label: template.label,
      sql: runtimeSql,
      rows: result.rows
    });
  } catch (error) {
    return res.status(500).json({
      message: "Ошибка при запросе к базе данных.",
      details: error.message
    });
  }
});

const server = app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});

async function shutdown() {
  server.close(async () => {
    await db.pool.end();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
