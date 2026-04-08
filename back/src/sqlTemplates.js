const ENTITY_CONFIG = {
  animals: {
    label: "Животные",
    table: "animals",
    columns: ["id", "name", "species", "age"]
  },
  employees: {
    label: "Сотрудники",
    table: "employees",
    columns: ["id", "full_name", "department", "position"]
  },
  cars: {
    label: "Автомобили",
    table: "cars",
    columns: ["id", "brand", "model", "production_year"]
  }
};

function escapeIdentifier(value) {
  if (!/^[a-z_][a-z0-9_]*$/i.test(value)) {
    throw new Error(`Unsafe SQL identifier: ${value}`);
  }

  return `"${value}"`;
}

function buildSql(entity) {
  const selectList = entity.columns.map(escapeIdentifier).join(", ");
  const tableName = escapeIdentifier(entity.table);

  return `SELECT ${selectList} FROM ${tableName} ORDER BY RANDOM() LIMIT 1;`;
}

module.exports = {
  ENTITY_CONFIG,
  buildSql
};
