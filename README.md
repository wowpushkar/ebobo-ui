# Ebobo UI

Дизайн-система на React 19 и Ant Design 6 в стиле Vega Neutral.

## Запуск

Нужны Node.js 24+ и pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm storybook
```

Storybook открывается на [127.0.0.1:6006](http://127.0.0.1:6006). В разделе «Темизация» есть песочница с переключением темы, плотности и шрифта. Раздел «Токены» описывает подключение CSS, палитру, типографику, отступы, радиусы и высоты контролов.

```sh
pnpm typecheck
pnpm build
pnpm build-storybook
```

`pnpm build` собирает пакеты. `pnpm build-storybook` создаёт статический каталог в `apps/storybook/storybook-static`.

## Пакеты

- `@ebobo/ui` включает основной каталог Ant Design 6 в теме Ebobo UI. 12 компонентов с собственным API и 69 дополнительных позиций каталога покрывают формы, навигацию, отображение данных, компоновку и обратную связь. Иконки доступны из `@ebobo/ui/icons`.
- `@ebobo/tokens` экспортирует тему для кода, CSS-переменные и JSON в формате DTCG. Для CSS доступны атрибуты `data-ebobo-theme` и `data-ebobo-density`.

```tsx
import { Button, TextField, UiProvider } from "@ebobo/ui";
import "@ebobo/ui/styles.css";

export function App() {
  return (
    <UiProvider colorScheme="system" density="comfortable">
      <form onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        console.log(data.get("project"));
      }}>
        <TextField name="project" label="Название проекта" required />
        <Button htmlType="submit">Сохранить</Button>
      </form>
    </UiProvider>
  );
}
```

У `TextField` и `Combobox` колбэк `onValueChange` получает строку. У `Checkbox` и `Switch` колбэк `onCheckedChange` получает boolean. `DateRangePicker` выдаёт диапазон календарных дат `YYYY-MM-DD` или `null` при очистке. `DataTable` принимает `rows`, типизированные `columns` и параметры сортировки, фильтров, выбора и пагинации Ant Design.

Новые компоненты принимают пропсы Ant Design. `NavigationMenu` используется для горизонтальной и боковой навигации. `Menu` открывает список действий. `CheckboxGroup` и `DirectoryTree` дополняют одноимённые разделы Storybook.

Для сообщений, уведомлений и императивных диалогов используй `useFeedback()` внутри `UiProvider`. Хук даёт доступ к `message`, `notification` и `modal` с текущей темой.

## Шрифт проекта

По умолчанию используется системный стек. Чтобы включить фирменный шрифт, загрузи его в приложении и передай в `UiProvider` CSS-стек с запасным шрифтом.

```tsx
<UiProvider fontFamily='"Brand Sans", system-ui, sans-serif'>
  <Project />
</UiProvider>
```

## Установка в другой проект

Собери архивы командой `pnpm pack:packages`. Оба архива появятся в `dist/releases`. Из проекта на React 19.3 установи их вместе, указав путь к этому каталогу.

```sh
pnpm add /path/to/ds/dist/releases/ebobo-tokens-0.1.0.tgz /path/to/ds/dist/releases/ebobo-ui-0.2.0.tgz
```

## MCP

Когда Storybook запущен, MCP доступен на [127.0.0.1:6006/mcp](http://127.0.0.1:6006/mcp). `.mcp.json` содержит настройки для клиента, читающего проектную MCP-конфигурацию. Клиенту с ручной настройкой укажи транспорт Streamable HTTP и тот же URL.

```sh
codex mcp add ebobo-ui --url http://127.0.0.1:6006/mcp
```

Пример запроса к агенту «Покажи API DataTable и историю с фильтрами». Storybook собирает документацию MCP из свойств компонентов и историй. Статическая сборка Storybook содержит манифесты, а локальный MCP обслуживает dev-сервер.

Визуальный ориентир — [Vega Neutral в shadcn/ui](https://ui.shadcn.com/docs/theming). Тема построена на [публичном API Ant Design](https://ant.design/docs/react/customize-theme/).
