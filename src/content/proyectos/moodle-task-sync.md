---
nombre: Moodle Task Sync
orden: 7
categorias: [automatizacion]
estado: Automatización personal
resumen: Consulta tareas, entregas y notas de Moodle, sincroniza el historial con Notion y envía a Telegram resúmenes de tareas pendientes, próximas entregas y notas nuevas.
etiquetaDecision: Decisión técnica
decision: La sesión de Moodle se inicia manualmente sin guardar la contraseña; la sincronización con Notion permite simular cambios antes de aplicarlos y se puede programar con Docker.
tags: [Python, Playwright, Notion, Telegram, Docker]
captura: ../../assets/img/moodle-task-sync-1280.webp
capturaAlt: Ilustración de Moodle Task Sync conectando Moodle con Notion y Telegram.
repo: https://github.com/MiguelMcx/moodle-task-sync
en:
  estado: Personal automation
  resumen: Retrieves Moodle assignments, submissions and grades, syncs the history with Notion, and sends Telegram summaries of pending work, upcoming deadlines and new grades.
  etiquetaDecision: Technical decision
  decision: Moodle login is completed manually without storing the password; Notion sync can be simulated before changes are applied, and the task can be scheduled with Docker.
  capturaAlt: Illustration of Moodle Task Sync connecting Moodle with Notion and Telegram.
---
