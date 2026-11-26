# Модуль разработки — zen-proxy

- **Remote:** `uladziislau/zen-proxy` (fork of `12errh/zen-proxy`)
- **Класс:** `tool` — локальный OpenAI/Anthropic-совместимый прокси к бесплатным моделям OpenCode Zen
- **Lifecycle:** `active`
- **Backlog:** `data/modules/development/tasks.development.json`
- **Adapter:** `data-only` (отдельный UI-адаптер отсутствует)

## Проверки

```bash
# В synchronika:
bun tools/audit/check-development.ts --root ~/Projects
bun tools/audit/conformance-scan.ts
```
