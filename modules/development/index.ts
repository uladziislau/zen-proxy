/**
 * Модуль разработки zen-proxy — canonical barrel.
 *
 * Backlog: `data/modules/development/tasks.development.json`.
 * Adapter: data-only (прокси-сервис без отдельного UI-адаптера).
 */

export const DEVELOPMENT_MODULE = {
  project: 'zen-proxy',
  remote: 'uladziislau/zen-proxy',
  backlogPath: 'data/modules/development/tasks.development.json',
  adapter: 'data-only',
} as const;
