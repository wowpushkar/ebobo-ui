# Ebobo UI

Я Денис Пушкарь, дизайнер и вайбкодер. Я сделал Ebobo UI, чтобы каждый мог бесплатно собирать интерфейсы для любых задач. Бери компоненты целиком, меняй под свой продукт или собирай на их основе собственную дизайн-систему. Можно использовать в личных и коммерческих проектах.

[Сайт](https://denpushkar.ru/ebobo-ui/) · [Компоненты](https://denpushkar.ru/ebobo-ui/docs/components/) · [Генератор градиентов](https://denpushkar.ru/ebobo-ui/gradient/) · [Changelog](https://denpushkar.ru/ebobo-ui/docs/changelog/) · [Подключение MCP](https://denpushkar.ru/ebobo-ui/docs/mcp/) · [Демо «Меридиан»](https://denpushkar.ru/ebobo-ui/meridian.html) · [npm](https://www.npmjs.com/package/ebobo-ui)

Ebobo UI работает с React 19 и TypeScript. В наборе 64 семейства компонентов и 3 готовые композиции, три темы, токены, иконки Lucide, Tabler и Hugeicons Free и MCP-сервер с документацией.

В [каталоге](https://denpushkar.ru/ebobo-ui/docs/components/) открой «Конструктор», чтобы менять свойства и копировать TSX. Во вкладке «Все варианты» сравни, например, размеры или стили кнопки. Тема и набор иконок над примером действуют только на этот пример.

В [Input](https://denpushkar.ru/ebobo-ui/docs/components/input/) для `type="password"` кнопка показа пароля включена по умолчанию. Отключить её можно через `passwordToggle={false}`. Для российского номера передай `type="tel" mask="phone-ru"`.

Лицензия [MIT](https://github.com/wowpushkar/ebobo-ui/blob/main/LICENSE). При распространении сохрани текст лицензии и [уведомления об авторских правах](https://github.com/wowpushkar/ebobo-ui/blob/main/THIRD_PARTY_NOTICES.txt).

## Быстрый старт

В приложении с React 19 и React DOM 19 выполни

```sh
npm install ebobo-ui
```

Можно также установить [архив релиза](https://denpushkar.ru/ebobo-ui/ebobo-ui-0.6.0.tgz) командой `npm install ./ebobo-ui-0.6.0.tgz`.

```tsx
import { Button, EboboProvider } from "ebobo-ui";
import "ebobo-ui/styles.css";

export function App() {
  return (
    <EboboProvider theme="monochrome">
      <Button>Сохранить</Button>
    </EboboProvider>
  );
}
```

| `theme` | Акцент | Начальный режим |
|---|---|---|
| `monochrome` | Чёрный, в тёмном режиме белый | Как в ОС |
| `blue-pidorok` | Синий `#2563EB` | Тёмный |
| `vanilla-pizda` | Пастельный mesh-градиент с тёмным текстом | Светлый |

Для своего режима передай `theme={{ name: "vanilla-pizda", mode: "dark" }}`. Старые значения `theme="light"`, `"dark"` и `"system"` работают с monochrome. Свой HEX в `accent` заменяет заливку темы. У кнопки `gradient={false}` оставляет сплошной цвет.

`EboboProvider` подключается один раз у корня приложения. Он задаёт тему, акцент, плотность, базовый радиус и шрифт, включая компоненты в порталах. По умолчанию используется системная гарнитура. Фирменный шрифт загружает приложение и передаёт в `fontFamily`.

Для отдельного блока используй `<EboboProvider scoped theme="vanilla-pizda">`. Тему блока наследуют и всплывающие меню. В [редакторе градиента](https://denpushkar.ru/ebobo-ui/docs/theming/#settings) выбери vanilla-pizda, перетащи пятна и настрой их размер и цвет. Скопируй код провайдера со свойством `mesh`. Для каждого пятна доступны `color`, `x`, `y` и `size` в процентах. Для фона — `start`, `pink`, `end`, угол `angle` в градусах и позиция среднего цвета `stop` в процентах.

В редакторе градиента выбери ховер основной кнопки. По умолчанию кнопки светлеют. Для затемнения задай `mesh={{ hover: "darken" }}`, для перелива — `mesh={{ hover: "flow" }}`. Скорость `mesh.speed` от 0,25× до 3× меняет длительность цикла. При 1× цикл длится 4,8 с. Интенсивность `mesh.intensity` от 0 до 200% задаёт размах движения пятен. Исходный размах — 100%. При 0% или уменьшении движения в ОС остаётся осветление.

```tsx
<EboboProvider theme="vanilla-pizda" mesh={{
  hover: "flow", speed: 1.5, intensity: 80,
  sky: { x: 15, y: 25, size: 125, color: "#bce7ff" },
  base: { pink: "#ffc4df", angle: 115 },
}}>
  <App />
</EboboProvider>
```

Готовый `styles.css` работает с обычной сборкой CSS. Если используешь Tailwind CSS 4, замени импорт готовых стилей в CSS приложения.

```css
@import "tailwindcss";
@import "ebobo-ui/tailwind.css";
```

`ebobo-ui/tokens` предоставляет семантические CSS-переменные, типизированные значения и экспорт `ebobo-ui/tokens.json`.

### Палитра и статусы

В [палитре](https://denpushkar.ru/ebobo-ui/docs/tokens/#palette) 10 цветов по 11 оттенков. Например, `palette.green[700]` из `ebobo-ui/tokens` соответствует `var(--ebobo-green-700)`. Оттенки постоянны, а [Badge](https://denpushkar.ru/ebobo-ui/docs/components/badge/#colors) подбирает фон, обводку и текст для светлого и тёмного режима.

```tsx
<Badge color="green">Оплачено</Badge>
<Badge variant="soft" color="blue">В работе</Badge>
<Badge variant="solid" color="red">Ошибка</Badge>
```

Свойство `color` без `variant` включает `soft`. Без цвета `soft` и `solid` используют `gray`. Обычный `<Badge>` по-прежнему использует акцент темы.

## Кнопки и переключатели

У всех тем базовый радиус 16 px. Для проекта его можно изменить через `<EboboProvider radius="8px">`. У отдельных кнопок `hover="lighten"` включает осветление, а `hover="darken"` — затемнение. Без этого свойства кнопка наследует настройку темы.

`<Button />` и `<Button variant="primary" />` задают основную кнопку. Прежнее имя `variant="default"` поддерживается для совместимости. Основная кнопка наследует заливку темы. Токен `controlShadows.primary` по умолчанию использует ту же тень `shadow-xs`, что и `outline`.

Градиент можно включить через `<EboboProvider buttonGradient>` для всего проекта или через `gradient` у отдельной основной кнопки. Для своего градиента переопредели `--ebobo-button-gradient`.

```tsx
<Button variant="primary">Сохранить</Button>
<Button gradient>Отправить</Button>
<Button gradient={false}>Продолжить</Button>
<Switch variant="ios" aria-label="Уведомления" />
<Switch variant="ios" size="sm" aria-label="Звук" />
```

## Риски на Slider

```tsx
<Slider aria-label="Скидка" defaultValue={[15, 60]} step={null}
  marks={{ 0: "0%", 15: "15%", 35: "35%", 60: "60%", 100: { label: "100%", style: { fontWeight: 600 } } }} />
```

`marks` задаёт опорные значения. Подпись принимает React-узел или объект с `label`, `className` и `style`. Нажатие на подпись перемещает ближайший бегунок. При `step={null}` с отметками можно выбрать только их, `min` и `max`. Числовой шаг добавляет промежуточные значения. Включи `dots`, чтобы показать их на шкале. При числе шагов больше 200 промежуточные риски прореживаются без изменения шага. `showLabels={false}` скрывает подписи, `included={false}` отключает заливку диапазона.

## Иконки

В [каталоге иконок](https://denpushkar.ru/ebobo-ui/docs/icons) выбери набор, категорию и стиль. Поиск понимает названия, синонимы и теги. Нажатие на иконку копирует импорт и JSX с текущими размером и толщиной. Такой импорт привязан к конкретному пакету. Для смены набора вместе с темой используй [Icon](https://denpushkar.ru/ebobo-ui/docs/components/icon).

В [режиме сравнения](https://denpushkar.ru/ebobo-ui/docs/icons?view=compare) рядом показаны контурные варианты из всех трёх пакетов. Размер и толщина у них общие. Поиск по имени из любой колонки сохраняет всю строку. Соответствия определяются по именам и синонимам из пакетов с поправками для разных названий. Тесты сверяют встроенные иконки с `ebobo-ui/icons`.

Каталог строится из экспортов `lucide-react`, `@tabler/icons-react` и `@hugeicons/core-free-icons` с рендерером `@hugeicons/react`. Псевдонимы не дублируют карточки. Vite загружает иконки группами по мере просмотра. Для поиска и категорий используются метаданные `lucide-static`, `@tabler/icons` и правила по названиям. Обновляй пакеты метаданных вместе с соответствующими React-пакетами.

В [темизации](https://denpushkar.ru/ebobo-ui/docs/theming) и настройках «Меридиана» доступны Lucide, Tabler и Hugeicons Free. Приложения сохраняют настройки по отдельности. По умолчанию используется Lucide с толщиной 2 на сетке 24 × 24. Ползунок меняет толщину от 1 до 3 с шагом 0,25.

```tsx
import { Button, EboboProvider, IconProvider, Spinner } from "ebobo-ui";
import { Download } from "ebobo-ui/icons";

export function Report() {
  return (
    <EboboProvider iconPack="tabler" iconStroke={1.75}>
      <Button><Download /> Скачать</Button>
      <Button iconPack="hugeicons"><Download /> Скачать CSV</Button>
      <IconProvider iconPack="lucide" iconStroke={2}>
        <Spinner aria-label="Подготовка отчёта" />
      </IconProvider>
    </EboboProvider>
  );
}
```

Для каждой настройки приоритет идёт от самой иконки к ближайшему компоненту, затем к теме. `IconProvider` позволяет настроить любой фрагмент интерфейса, включая меню в порталах. Встроенные иконки и импорты из `ebobo-ui/icons` переключаются автоматически. Произвольные SVG и графики сохраняют свои стили. Токен `icons.stroke` экспортируется в CSS как `--ebobo-icon-stroke`.

Для статического имени используй именованный импорт, чтобы сборщик мог исключить лишние рисунки. Для динамического выбора есть [Icon](https://denpushkar.ru/ebobo-ui/docs/components/icon) с типом `IconName`, например `<Icon name="Download" />`. Доступные имена перечислены в [icons.ts](https://github.com/wowpushkar/ebobo-ui/blob/main/packages/ui/src/icons.ts). Дополнительные свойства передавай через `lucideProps`, `tablerProps` или `hugeiconsProps`. Атрибут `aria-label` укажи на кнопке без подписи.

Чтобы добавить новую роль, установи соответствующие пакеты в приложение и передай в `createIcon` [три исходных рисунка](https://denpushkar.ru/ebobo-ui/docs/theming#custom-icons). Для залитых иконок Tabler изменение толщины линии не влияет на заливку.

## MCP для Codex

Установи Node.js 24 с npm. MCP-клиент сам запускает локальный сервер, который отдаёт встроенные примеры и свойства компонентов. Секреты и доступ к репозиторию не нужны.

```sh
codex mcp add ebobo-ui -- npx -y ebobo-ui@0.6.0 mcp
codex mcp list
```

Если пакет установлен из архива, используй вместо npx локальный файл. В macOS или Linux из корня проекта выполни `codex mcp add ebobo-ui -- node "$PWD/node_modules/ebobo-ui/cli.mjs" mcp`.

В новом чате попроси Codex найти Button через `docs-list` и показать пример через `docs-show` с `id: "button"`. Инструмент `docs-show-story` возвращает код по `storyId`, например `button--example`.

## Разработка

Нужны Node.js 24 и pnpm 11.25.0.

```sh
git clone https://github.com/wowpushkar/ebobo-ui.git
cd ebobo-ui
pnpm install --frozen-lockfile
pnpm docs
```

Открой [локальный сайт](http://127.0.0.1:6006/). Поиск работает по ⌘K или Ctrl+K. Вместе с каталогом запускается локальный HTTP-сервер MCP. Если работаешь над исходниками, вместо версии из npm подключи `codex mcp add ebobo-ui --url http://127.0.0.1:6006/mcp`. В статической версии сайта HTTP-сервера MCP нет.

- `pnpm typecheck` проверяет типы во всём проекте.
- `pnpm test:icons` проверяет каталог иконок, поиск, рендер, JSX и наследование настроек.
- `pnpm dashboard` запускает дашборд на порту 4175.
- `pnpm build-dashboard` собирает веб-версию и автономный `apps/dashboard/dist/ebobo-dashboard.html`.
- `pnpm pack:public` собирает единый пакет в `dist/public/`. Внутренние пакеты рабочего пространства публиковать не требуется.
- `node scripts/check-package.mjs /путь/к/node_modules/ebobo-ui` проверяет установленный пакет и ответы MCP.
- До публикации в npm сайт предлагает готовый архив. После проверки версии в реестре запускай сборку с `VITE_NPM_LIVE=true`, чтобы включить команды npm и npx.
- `pnpm build:site` собирает пакет и сайт с прямыми ссылками под `/ebobo-ui/`. В `dist/ebobo-ui-beget.zip` находится только каталог проекта. Распаковывай в `public_html`, сохраняя корень и соседние проекты.

## Добавление примера

Создай `apps/docs/src/examples/<slug>.tsx` с экспортом React-компонента по умолчанию и добавь строку в `apps/docs/src/descriptions.ts`. Пример в браузере, копируемый код и ответ MCP используют один файл. При сборке каталог проверяет наличие примера для каждого семейства из `packages/ui/src/components`.
