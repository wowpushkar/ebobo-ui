# Ebobo UI

Дизайн-система для React и TypeScript. **Ebenya** — стиль компонентов. **Neutral** — светлая и тёмная серые палитры с системным шрифтом.

## Запуск

```sh
pnpm install
pnpm docs
```

[Каталог Ebobo UI](http://127.0.0.1:6006/docs/components) содержит 63 семейства компонентов и 3 готовых примера композиции. У каждой страницы есть интерактивный пример и копируемый TSX. Для компонентов доступны основные свойства из TypeScript. Поиск открывается по ⌘K или Ctrl+K.

[Темизация](http://127.0.0.1:6006/docs/theming) меняет внешний вид всего каталога. [Токены](http://127.0.0.1:6006/docs/tokens) показывают CSS-переменные текущей темы. [«Меридиан»](http://127.0.0.1:6006/meridian.html) открывается на том же сервере.

- `pnpm typecheck` проверяет типы во всём проекте.
- `pnpm build-docs` собирает каталог с прямыми ссылками и «Меридианом» в `apps/docs/dist/`. Раздавай содержимое из корня HTTP-сервера. Для статической версии MCP запускается отдельно через `pnpm docs`.
- `pnpm dashboard` запускает отдельный сервер разработки дашборда на порту 4175.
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

Сервер MCP запускается вместе с каталогом командой `pnpm docs`. Конфигурация проекта использует `http://127.0.0.1:6006/mcp`. Для установки в Codex CLI используй:

```sh
codex mcp add ebobo-ui --url http://127.0.0.1:6006/mcp
```

`docs-list` возвращает страницы и идентификаторы. `docs-show` принимает `id` страницы или имя компонента, например `Button`. `docs-show-story` возвращает код по `storyId` из `docs-list` с параметром `withStoryIds: true`.

## Добавление примера

Создай `apps/docs/src/examples/<slug>.tsx` с экспортом React-компонента по умолчанию и добавь строку в `apps/docs/src/descriptions.ts`. Пример в браузере, копируемый код и ответ MCP используют один файл. При сборке каталог проверяет наличие примера для каждого семейства из `packages/ui/src/components`.

Уведомления о лицензиях находятся в [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt).
