import type { Page } from "./catalog.ts";
import pkg from "../package.json" with { type: "json" };

export const version = pkg.version;
export const archive = "ebobo-ui-" + version + ".tgz";
export const repo = "https://github.com/wowpushkar/ebobo-ui";
export const website = "https://denpushkar.ru/ebobo-ui";
export const install = "npm install ebobo-ui";
export const home: Page = {
  slug: "home", title: "Ebobo UI", path: "/",
  description: "Открытая дизайн-система Дениса Пушкаря для React и TypeScript. Конструктор компонентов, три темы, редактор mesh-градиента, иконки и MCP для Codex. Лицензия MIT.",
  sections: [],
};

export const installation: Page = {
  slug: "installation", title: "Установка", path: "/docs/installation",
  description: "Нужны React 19 и React DOM 19. Компоненты, стили, токены и MCP входят в один пакет.",
  sections: [
    {
      id: "access", title: "Доступ и лицензия",
      text: "Каталог открыт без регистрации. Для установки не нужны приглашение, токен npm или доступ к хостингу. Можно менять код, использовать его в личных и коммерческих проектах. При распространении сохрани текст MIT и уведомления об авторских правах.",
    },
    {
      id: "install", title: "Установка в проект",
      text: "Выполни команду в каталоге приложения. Если пример импортирует другие пакеты напрямую, добавь их в зависимости своего проекта.",
      code: install, language: "bash",
    },
    {
      id: "archive", title: "Установка из архива",
      text: "Для установки фиксированной версии скачай архив, положи в корень проекта и выполни команду.",
      code: "npm install ./" + archive, language: "bash",
    },
    {
      id: "provider", title: "Подключение",
      text: "Один EboboProvider в корне приложения управляет темой страницы, включая диалоги и выпадающие меню.",
      code: `import { Button, EboboProvider } from "ebobo-ui";
import "ebobo-ui/styles.css";

export function App() {
  return (
    <EboboProvider theme="monochrome">
      <Button>Сохранить</Button>
    </EboboProvider>
  );
}`,
    },
    {
      id: "tailwind", title: "Tailwind CSS 4",
      text: "В примерах используются классы Tailwind для раскладки. Если проект работает с Tailwind, замени импорт готового styles.css этими строками в основном CSS.",
      code: '@import "tailwindcss";\n@import "ebobo-ui/tailwind.css";', language: "css",
    },
  ],
};

export const mcp: Page = {
  slug: "mcp", title: "MCP", path: "/docs/mcp",
  description: "Подключи каталог Ebobo UI к Codex. Агент сможет находить компоненты, читать их свойства и брать код из примеров.",
  sections: [
    {
      id: "access", title: "Что потребуется",
      text: "Установи Node.js 24 с npm и клиент с поддержкой MCP. Сервер работает локально через stdio. Он читает встроенную документацию. Доступ к GitHub, Beget или файлам проекта ему не нужен. Для первой загрузки нужен интернет.",
    },
    {
      id: "codex", title: "Подключение к Codex",
      text: "В терминале добавь сервер и проверь его в списке. Если ebobo-ui уже подключён по HTTP, выбери один из двух способов.",
      code: `codex mcp add ebobo-ui -- npx -y ebobo-ui@${version} mcp\ncodex mcp list`, language: "bash",
    },
    {
      id: "json", title: "Другие MCP-клиенты",
      text: "Если клиент поддерживает mcpServers, добавь запись ebobo-ui к существующим серверам в настройках JSON. Перезапусти клиент.",
      code: JSON.stringify({mcpServers: {"ebobo-ui": {command: "npx", args: ["-y", "ebobo-ui@" + version, "mcp"]}}}, null, 2), language: "json",
    },
    {
      id: "offline", title: "Codex из установленного пакета",
      text: "После установки из архива или npm укажи команду node и полный путь к cli.mjs первым аргументом, затем mcp. В macOS или Linux выполни в корне проекта следующую команду.",
      code: 'codex mcp add ebobo-ui -- node "$PWD/node_modules/ebobo-ui/cli.mjs" mcp', language: "bash",
    },
    {
      id: "start", title: "Для разработки библиотеки",
      text: "Для работы с исходниками запусти локальный каталог. Пока работает pnpm docs, в другом терминале можно подключить Codex командой codex mcp add ebobo-ui --url http://127.0.0.1:6006/mcp. На публичном сайте HTTP-сервера MCP нет.",
      language: "bash", code: "git clone " + repo + ".git\ncd ebobo-ui\npnpm install --frozen-lockfile\npnpm docs",
    },
    {
      id: "tools", title: "Проверка подключения",
      text: "Открой новый чат. Попроси агента вызвать docs-list с запросом Button, затем docs-show с id button. В ответе должны быть пример TSX и свойства кнопки. docs-show-story возвращает код по storyId, например button--example.",
    },
    {
      id: "task", title: "Пример запроса",
      code: "Найди в Ebobo UI компоненты Data Table, Select и Date Picker. Собери таблицу заказов с фильтрами по статусу и дате.", language: "text",
    },
  ],
};
