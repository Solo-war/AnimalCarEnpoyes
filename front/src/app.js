const state = {
  activeEntity: null,
  entities: []
};

const apiBaseUrl =
  window.location.port === "8081"
    ? `${window.location.protocol}//${window.location.hostname}:8080`
    : "";

const buttonRow = document.querySelector("#buttonRow");
const statusText = document.querySelector("#statusText");
const sqlPreview = document.querySelector("#sqlPreview");
const tableWrap = document.querySelector("#tableWrap");

async function fetchEntities() {
  const response = await fetch(`${apiBaseUrl}/api/entities`);
  if (!response.ok) {
    throw new Error("Не удалось получить конфигурацию сущностей.");
  }

  const data = await response.json();
  state.entities = data.entities || [];
}

async function loadEntitiesWithRetry(attempts = 10) {
  let lastError = null;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      await fetchEntities();
      return;
    } catch (error) {
      lastError = error;
      updateStatus(`Ожидание backend: попытка ${attempt} из ${attempts}...`);
      await new Promise((resolve) => window.setTimeout(resolve, 1000));
    }
  }

  throw lastError || new Error("Не удалось получить конфигурацию сущностей.");
}

function renderButtons() {
  buttonRow.innerHTML = "";

  state.entities.forEach((entity, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "entity-button";
    button.textContent = entity.label;
    button.dataset.entity = entity.key;

    if (index === 0) {
      setActiveEntity(entity.key);
      button.classList.add("is-active");
    }

    button.addEventListener("click", () => runQuery(entity.key));
    buttonRow.appendChild(button);
  });
}

function setActiveEntity(key) {
  state.activeEntity = key;

  document.querySelectorAll(".entity-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.entity === key);
  });
}

function updateStatus(message) {
  if (statusText) {
    statusText.textContent = message;
  }
}

function renderRows(rows) {
  if (!rows.length) {
    tableWrap.innerHTML = '<p class="empty-state">Запрос выполнен, но строки не найдены.</p>';
    return;
  }

  const columns = Object.keys(rows[0]);
  const thead = `<thead><tr>${columns.map((column) => `<th>${column}</th>`).join("")}</tr></thead>`;
  const tbody = `<tbody>${rows
    .map((row) => `<tr>${columns.map((column) => `<td>${row[column] ?? ""}</td>`).join("")}</tr>`)
    .join("")}</tbody>`;

  tableWrap.innerHTML = `<table>${thead}${tbody}</table>`;
}

async function runQuery(entityKey) {
  const entity = state.entities.find((item) => item.key === entityKey);

  if (!entity) {
    updateStatus("Сущность не найдена.");
    return;
  }

  setActiveEntity(entity.key);
  updateStatus(`Выполняется запрос для "${entity.label}"...`);

  try {
    const response = await fetch(`${apiBaseUrl}/api/query`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        entity: entity.key,
        sql: entity.sql
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Не удалось выполнить запрос.");
    }

    sqlPreview.textContent = data.sql;
    renderRows(data.rows || []);
    updateStatus("");
  } catch (error) {
    tableWrap.innerHTML = `<p class="error-state">${error.message}</p>`;
    sqlPreview.textContent = entity.sql;
    updateStatus("Запрос завершился с ошибкой.");
  }
}

async function bootstrap() {
  try {
    await loadEntitiesWithRetry();
    renderButtons();

    if (state.entities.length > 0) {
      await runQuery(state.entities[0].key);
    } else {
      updateStatus("Список сущностей пуст.");
    }
  } catch (error) {
    updateStatus(error.message);
    tableWrap.innerHTML = `<p class="error-state">${error.message}</p>`;
  }
}

bootstrap();
