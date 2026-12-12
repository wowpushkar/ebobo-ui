# Ebobo UI

Дизайн-система для React и TypeScript. **Ebenya** — стиль компонентов. **Neutral** — светлая и тёмная серые палитры с системным шрифтом.

## Запуск

```sh
pnpm install
pnpm storybook
pnpm dashboard
```

[Storybook](http://127.0.0.1:6006/) включает каталог, примеры, описание props, руководства по темизации и токенам. [«Меридиан»](http://127.0.0.1:4175/) показывает компоненты на одном интерфейсе с заказами, графиками, фильтрами и экспортом.

- `pnpm typecheck` проверяет типы во всём проекте.
- `pnpm build-storybook` собирает статический каталог в `apps/storybook/storybook-static/`.
- `pnpm build-dashboard` собирает веб-версию и автономный `apps/dashboard/dist/ebobo-dashboard.html`.
- `pnpm pack:packages` собирает архивы `@ebobo/ui` и `@ebobo/tokens` в `dist/releases/`.

## Использование в приложении

Установи оба архива одной версии из `dist/releases/`. React и React DOM предоставляются приложением.

```tsx
import { Button, EboboProvider } from "@ebobo/ui";
import "@ebobo/ui/styles.css";

export function App() {
  return (
    <EboboProvider theme="system" accent="#4263EB">
      <Button>Сохранить</Button>
    </EboboProvider>
  );
}
```

`EboboProvider` подключается один раз у корня приложения. Он задаёт тему, акцент, плотность, базовый радиус и шрифт, включая компоненты в порталах. По умолчанию используется системная гарнитура. Фирменный шрифт загружает приложение и передаёт в `fontFamily`.

Готовый `styles.css` работает с обычной сборкой CSS. При использовании Tailwind CSS 4 добавь в CSS приложения:

```css
@import "tailwindcss";
@import "@ebobo/ui/tailwind.css";
```

`@ebobo/tokens` предоставляет семантические CSS-переменные, типизированные значения и экспорт `@ebobo/tokens/tokens.json`.

## MCP для Codex

Сервер каталога запускается вместе со Storybook. Конфигурация проекта использует `http://127.0.0.1:6006/mcp`. Для установки в Codex CLI используй:

```sh
codex mcp add ebobo-ui --url http://127.0.0.1:6006/mcp
```

Агент может получить описание компонента, props и примеры из Storybook. Для начала попроси его найти Button, Table и Select в Ebobo UI и собрать список заказов.

Уведомления о лицензиях находятся в [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt).
