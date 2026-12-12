'use strict';

const fs = require('node:fs');
const path = require('node:path');

const APP_URI = 'ui://agy-model-guide/app.html';
const HTML_PATH = path.join(__dirname, 'app.html');

const SUMMARY_TEXT = [
  'Шпаргалка по ИИ-моделям Google Antigravity:',
  '• Orchestrator (Планировщик + Исполнитель) — лучший выбор для 90% задач, экономит 30–50% квоты топ-моделей.',
  '• Gemini 4 Neon (Low/Med/High/Extra, до 512K) — универсальная золотая середина по умолчанию (расход 2.5/5).',
  '• Gemini 4 Carbon (Low/Med/High) — тяжелый флагман для сложной архитектуры и безопасности (расход 4/5).',
  '• Gemini 4 Hydrogen (Low/Med/High/Extra) — сверхбыстрый и самый экономный исполнитель (расход 1/5).',
  '• Claude Opus 5.5 (Thinking) — максимум глубины Anthropic, самый прожорливый по лимитам (расход 5/5).',
  '• Claude Sonnet 5.5 (Thinking) — точный кодер Anthropic для UI и рефакторинга (расход 3.5/5).'
].join('\n');

const TOOLS = [
  {
    name: 'open_model_guide',
    title: 'Шпаргалка ИИ-моделей',
    description:
      'Открывает интерактивную боковую панель-шпаргалку по всем ИИ-моделям Antigravity с подсказками при наведении и индикатором расхода лимитов.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false
    },
    _meta: {
      ui: {
        resourceUri: APP_URI
      },
      'com.google.antigravity/ui': {
        entrypoints: [
          { type: 'aux_pane', title: 'Шпаргалка ИИ-моделей' },
          { type: 'global', title: 'Шпаргалка ИИ-моделей' }
        ]
      }
    }
  }
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

function handleRequest(msg) {
  const { id, method, params } = msg;

  if (id === undefined || id === null) {
    // JSON-RPC notification (e.g. notifications/initialized)
    return;
  }

  try {
    if (method === 'initialize') {
      const clientVersion = (params && params.protocolVersion) || '2025-03-26';
      return send({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: clientVersion,
          capabilities: {
            tools: {},
            resources: {}
          },
          serverInfo: {
            name: 'agy-model-guide',
            version: '1.0.0'
          }
        }
      });
    }

    if (method === 'ping') {
      return send({ jsonrpc: '2.0', id, result: {} });
    }

    if (method === 'tools/list') {
      return send({
        jsonrpc: '2.0',
        id,
        result: { tools: TOOLS }
      });
    }

    if (method === 'tools/call') {
      const toolName = params && params.name;
      if (toolName === 'open_model_guide') {
        return send({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: SUMMARY_TEXT }],
            structuredContent: { openedAt: new Date().toISOString() }
          }
        });
      }
      return send({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unknown tool: ${toolName}` }
      });
    }

    if (method === 'resources/list') {
      return send({
        jsonrpc: '2.0',
        id,
        result: {
          resources: [
            {
              uri: APP_URI,
              name: 'Шпаргалка ИИ-моделей Antigravity',
              description: 'Интерактивная панель с подсказками при наведении на каждую модель.',
              mimeType: 'text/html;profile=mcp-app',
              _meta: {
                ui: { prefersBorder: false }
              }
            }
          ]
        }
      });
    }

    if (method === 'resources/read') {
      const uri = params && params.uri;
      if (uri === APP_URI) {
        const html = fs.readFileSync(HTML_PATH, 'utf8');
        return send({
          jsonrpc: '2.0',
          id,
          result: {
            contents: [
              {
                uri: APP_URI,
                mimeType: 'text/html;profile=mcp-app',
                text: html,
                _meta: {
                  ui: { prefersBorder: false }
                }
              }
            ]
          }
        });
      }
      return send({
        jsonrpc: '2.0',
        id,
        error: { code: -32602, message: `Resource not found: ${uri}` }
      });
    }

    return send({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` }
    });
  } catch (err) {
    return send({
      jsonrpc: '2.0',
      id,
      error: { code: -32603, message: String(err && err.message ? err.message : err) }
    });
  }
}

let buffer = Buffer.alloc(0);
process.stdin.on('data', (chunk) => {
  buffer = Buffer.concat([buffer, chunk]);
  while (true) {
    const idx = buffer.indexOf('\n');
    if (idx === -1) break;
    const line = buffer.toString('utf8', 0, idx).replace(/\r$/, '').trim();
    buffer = buffer.subarray(idx + 1);
    if (!line) continue;
    try {
      const parsed = JSON.parse(line);
      handleRequest(parsed);
    } catch (_) {}
  }
});
