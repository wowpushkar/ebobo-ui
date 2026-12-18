import { descriptions } from "./descriptions.ts";

export type Prop = { name: string; type: string; required: boolean; initial?: string };
export type Part = { name: string; props: Prop[] };
export type Example = { code: string; imports: string; parts: Part[] };
export type Examples = Record<string, Example>;
export type Section = { id: string; title: string; text?: string; code?: string; language?: string };
export type Page = {
  slug: string;
  title: string;
  path: string;
  description: string;
  sections: Section[];
};

export const components: Page[] = descriptions.map(([slug, title, description]) => ({
  slug,
  title,
  description,
  path: "/docs/components/" + slug,
  sections: [],
}));

export const latest = components.filter(({ slug }) => ["code-block", "trace"].includes(slug));
export const index: Page = {
  slug: "components",
  title: "Компоненты",
  path: "/docs/components",
  description: `${components.length} компонентов и примеров для React. Открой пример, чтобы проверить его в работе и скопировать код.`,
  sections: [
    { id: "new", title: "Новое" },
    { id: "all", title: "Все компоненты" },
  ],
};

export const guides: Page[] = [
  {
    slug: "installation",
    title: "Установка",
    path: "/docs/installation",
    description:
      "Ebobo UI работает с React 19 и TypeScript. Для подключения нужны пакеты @ebobo/ui и @ebobo/tokens одной версии.",
    sections: [
      {
        id: "packages",
        title: "Пакеты",
        text: "В корне репозитория запусти сборку. Скопируй оба архива из dist/releases в каталог vendor своего приложения.",
        code: "pnpm install\npnpm pack:packages",
        language: "bash",
      },
      {
        id: "install",
        title: "В проекте",
        text: "Выполни команду в каталоге приложения. React и React DOM должны быть установлены в проекте.",
        code: "pnpm add ./vendor/ebobo-ui-*.tgz ./vendor/ebobo-tokens-*.tgz",
        language: "bash",
      },
      {
        id: "provider",
        title: "Подключение",
        text: "Один EboboProvider в корне приложения управляет темой страницы, включая диалоги и выпадающие меню.",
        code: `import { Button, EboboProvider } from "@ebobo/ui";
import "@ebobo/ui/styles.css";

export function App() {
  return (
    <EboboProvider theme="system">
      <Button>Сохранить</Button>
    </EboboProvider>
  );
}`,
      },
      {
        id: "tailwind",
        title: "Tailwind CSS 4",
        text: "В примерах используются классы Tailwind для раскладки. Если проект работает с Tailwind, замени импорт готового styles.css этими строками в основном CSS.",
        code: '@import "tailwindcss";\n@import "@ebobo/ui/tailwind.css";',
        language: "css",
      },
    ],
  },
  {
    slug: "theming",
    title: "Темизация",
    path: "/docs/theming",
    description:
      "Стиль Ebenya использует нейтральную палитру и системный шрифт. Настройки сохраняются в этом браузере и применяются ко всему каталогу.",
    sections: [
      { id: "settings", title: "Настройки" },
      {
        id: "provider",
        title: "EboboProvider",
        text: "Режим system следует за темой ОС. Акцент задаётся цветом HEX из шести цифр. Значение null возвращает нейтральную палитру. Цвет текста на заливке рассчитывается автоматически.",
        code: '<EboboProvider theme="system" accent="#4263EB" density="comfortable" radius="0.625rem">\n  <App />\n</EboboProvider>',
      },
      {
        id: "font",
        title: "Шрифт и размеры",
        text: "Передай CSS-стек в fontFamily. Файлы фирменного шрифта подключает приложение. Параметр radius задаёт базовый радиус в единицах CSS. В режиме compact основные поля и кнопки становятся ниже.",
      },
    ],
  },
  {
    slug: "tokens",
    title: "Токены",
    path: "/docs/tokens",
    description:
      "Семантические цвета, шрифты и размеры Ebenya. Имена переменных одинаковы для светлой и тёмной тем.",
    sections: [
      {
        id: "colors",
        title: "Цвета",
        text: "Нажми на образец, чтобы скопировать CSS-переменную. Образцы показывают текущую тему.",
      },
      { id: "typography", title: "Типографика" },
      { id: "layout", title: "Отступы и радиусы" },
      { id: "sizes", title: "Высоты контролов" },
      {
        id: "usage",
        title: "Подключение",
        text: "Стили библиотеки уже содержат токены. Отдельно их можно подключить из @ebobo/tokens/styles.css. Значения доступны в @ebobo/tokens/tokens.json и в TypeScript.",
        code: 'import { colors, controlHeights, font, radii, spacing } from "@ebobo/tokens";',
        language: "ts",
      },
      {
        id: "css",
        title: "Пример CSS",
        language: "css",
        code: `.summary {
  color: var(--card-foreground);
  background: var(--card);
  border: 1px solid var(--border);
  padding: calc(var(--ebobo-spacing) * 4);
  border-radius: var(--radius);
}`,
      },
    ],
  },
  {
    slug: "mcp",
    title: "MCP",
    path: "/docs/mcp",
    description:
      "Подключи каталог Ebobo UI к Codex, чтобы агент находил компоненты, читал их свойства и брал код из примеров.",
    sections: [
      {
        id: "start",
        title: "Запуск",
        text: "В корне репозитория запусти локальный каталог. Сервер MCP доступен по адресу http://127.0.0.1:6006/mcp, пока работает команда.",
        language: "bash",
        code: "pnpm docs",
      },
      {
        id: "codex",
        title: "Подключение к Codex",
        text: "Если ebobo-ui уже подключён, повторять команду не нужно.",
        code: "codex mcp add ebobo-ui --url http://127.0.0.1:6006/mcp",
        language: "bash",
      },
      {
        id: "tools",
        title: "Инструменты",
        text: "docs-list возвращает каталог. docs-show принимает id страницы и отдаёт её описание, свойства и пример. docs-show-story возвращает исходный код по storyId.",
      },
      {
        id: "task",
        title: "Пример запроса",
        code: "Найди в Ebobo UI компоненты Data Table, Select и Date Picker. Собери таблицу заказов с фильтрами по статусу и дате.",
        language: "text",
      },
    ],
  },
];
export const sections = [guides[0], index, ...guides.slice(1)];
export const pages = [...sections, ...components];

export function pageMarkdown(page: Page, example?: Example) {
  const blocks = ["# " + page.title, page.description];
  if (page === index) blocks.push(components.map((c) => `- [${c.title}](${c.path})`).join("\n"));
  else
    for (const section of page.sections) {
      blocks.push("## " + section.title);
      if (section.text) blocks.push(section.text);
      if (section.code)
        blocks.push(["```" + (section.language ?? "tsx"), section.code, "```"].join("\n"));
    }
  if (example) {
    blocks.push("## Пример", ["```tsx", example.code, "```"].join("\n"));
    for (const part of example.parts) {
      blocks.push(
        "## " + part.name,
        part.props
          .map(
            (p) =>
              "- " +
              p.name +
              (p.required ? "" : "?") +
              ": " +
              p.type +
              (p.initial ? " = " + p.initial : ""),
          )
          .join("\n"),
      );
    }
  }
  return blocks.join("\n\n");
}
