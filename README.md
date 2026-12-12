# Шпаргалка ИИ-моделей для Google Antigravity (`agy-model-guide`)

Интерактивный плагин (MCP App + Skill) для **Google Antigravity**, который добавляет удобную боковую панель-шпаргалку по всем ИИ-моделям в вашем меню:

- **Gemini 4 Neon** (`Low / Medium / High / Extra`)
- **Gemini 4 Carbon** (`Low / Medium / High`)
- **Gemini 4 Hydrogen** (`Low / Medium / High / Extra`)
- **Orchestrator** (связка Планировщик + Исполнитель)
- **Claude Opus 5.5** (`Thinking`)
- **Claude Sonnet 5.5** (`Thinking`)

## Возможности

- **Подсказки при наведении:** наведите курсор на любую модель — мгновенно отобразится её роль, шкала прожорливости по лимитам (1/5 — 5/5), пул квот (5-часовое окно и недельный потолок), для каких задач она идеальна и на что её лучше не тратить.
- **Переключатель Thinking (`Low / Medium / High / Extra`):** наглядно показывает, как выбранный уровень размышлений влияет на расход квоты.
- **Встроенный интерфейс в Antigravity:** открывается через кнопку **`+`** в правой боковой панели или через **Plugins** в левом меню.
- **Команда `/model-advisor`:** быстрый советник прямо в чате под вашу текущую задачу.

## Установка

### Вариант 1: Через папку плагинов Antigravity
Склонируйте репозиторий в директорию пользовательских плагинов Antigravity:

**Windows (PowerShell):**
```powershell
git clone https://github.com/<ваш-ник>/agy-model-guide.git "$env:USERPROFILE\.gemini\config\plugins\agy-model-guide"
```

**macOS / Linux:**
```bash
git clone https://github.com/<ваш-ник>/agy-model-guide.git ~/.gemini/config/plugins/agy-model-guide
```

Плагин подхватится автоматически без перезапуска Antigravity (требуется установленный `node` или встроенный рантайм Antigravity).

### Вариант 2: Через Antigravity CLI
```bash
agy plugin install https://github.com/<ваш-ник>/agy-model-guide
```

## Структура

```text
agy-model-guide/
├── plugin.json                 # Манифест плагина Antigravity
├── mcp_config.json             # Конфигурация локального stdio MCP-сервера
├── assets/logo.svg             # Иконка плагина
├── bin/
│   ├── server.cjs              # Нулевая зависимость: Node.js MCP-сервер
│   └── app.html                # Однофайловый MCP App UI (с адаптацией под тему)
└── skills/
    └── model-advisor/SKILL.md  # Навык /model-advisor
```
