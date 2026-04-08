const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.POSTGRES_HOST || "postgres",
  port: Number(process.env.POSTGRES_PORT || 5432),
  database: process.env.POSTGRES_DB || "botvinkov",
  user: process.env.POSTGRES_USER || "botvinkov",
  password: process.env.POSTGRES_PASSWORD || "botvinkov"
});

module.exports = {
  pool,
  query(text, params) {
    return pool.query(text, params);
  }
};

