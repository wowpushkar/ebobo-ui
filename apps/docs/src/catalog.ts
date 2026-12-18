import { installation, mcp, website } from "./access.ts";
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

export const latest = components.filter(({ slug }) => ["icon", "code-block", "trace"].includes(slug));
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
  installation,
  {
    slug: "icons",
    title: "Иконки",
    path: "/docs/icons",
    description:
      "Lucide, Tabler и Hugeicons Free. Нажми на иконку, чтобы скопировать импорт и JSX с выбранными параметрами.",
    sections: [
      {
        id: "catalog",
        title: "Каталог",
        text: "Поиск по названию, тегам и категориям. Размер и толщина меняются только в каталоге. У залитых иконок Tabler толщина фиксирована.",
      },
      {
        id: "comparison",
        title: "Сравнение",
        text: "Открой вкладку «Сравнение» и введи название иконки из любого набора. В каждой строке показаны три контурных варианта с общим размером и толщиной. Нажми на нужный вариант, чтобы скопировать его код.",
      },
      {
        id: "packages",
        title: "Подключение",
        text: "Используй lucide-react, @tabler/icons-react или @hugeicons/react вместе с @hugeicons/core-free-icons. Для автоматической смены набора в EboboProvider смотри компонент Icon.",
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
        code: '<EboboProvider theme="system" iconPack="lucide" iconStroke={2}>\n  <App />\n</EboboProvider>',
      },
      {
        id: "buttons",
        title: "Заливка кнопок",
        text: "По умолчанию заливка сплошная. Включи buttonGradient в EboboProvider, чтобы добавить градиент всем основным кнопкам. Свойство gradient на отдельной кнопке имеет приоритет. Тень подстраивается под цвет заливки.",
        code: `<EboboProvider accent="#2563eb" buttonGradient>
  <Button>Сохранить</Button>
  <Button gradient={false}>Продолжить</Button>
</EboboProvider>`,
      },
      {
        id: "icons",
        title: "Набор иконок",
        text: "Доступны lucide, tabler и hugeicons. По умолчанию выбран Lucide с толщиной 2 на сетке 24 × 24. Иконка наследует набор и толщину независимо. Ближайшее заданное значение имеет приоритет, в том числе в выпадающих меню и диалогах.",
        code: `import { Button, IconProvider, Spinner } from "ebobo-ui";
import { Download } from "ebobo-ui/icons";

export function Report() {
  return (
    <IconProvider iconPack="hugeicons" iconStroke={1.5}>
      <Button iconPack="tabler">
        <Download /> Скачать
      </Button>
      <Spinner aria-label="Загрузка" />
    </IconProvider>
  );
}`,
      },
      {
        id: "native-icons",
        title: "Свойства библиотек",
        text: "Для известных иконок используй именованные импорты из ebobo-ui/icons. Для динамического имени есть компонент Icon. Свойства lucideProps, tablerProps и hugeiconsProps передаются только выбранной библиотеке. Встроенный набор Hugeicons использует бесплатный стиль Stroke Rounded.",
        code: `import { Bell } from "ebobo-ui/icons";

<Bell
  lucideProps={{ nonScalingStroke: true }}
  tablerProps={{ stroke: 1.75 }}
  hugeiconsProps={{ primaryColor: "currentColor", strokeWidth: 1.5 }}
/>`,
      },
      {
        id: "custom-icons",
        title: "Своя иконка",
        text: "Для новой роли подключи исходные пакеты к приложению и передай в createIcon три именованных импорта. Для залитых иконок Tabler толщина контура не применяется.",
        code: `import { createIcon } from "ebobo-ui";
import { Heart } from "lucide-react";
import { IconHeartFilled } from "@tabler/icons-react";
import { FavouriteIcon } from "@hugeicons/core-free-icons";

const Favorite = createIcon({
  lucide: Heart, tabler: IconHeartFilled, hugeicons: FavouriteIcon,
});`,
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
        id: "icons",
        title: "Иконки",
        text: "Токен icons.pack задаёт набор по умолчанию. Толщина icons.stroke доступна в CSS через --ebobo-icon-stroke. В настройках можно выбрать значение от 1 до 3 с шагом 0,25.",
      },
      {
        id: "usage",
        title: "Подключение",
        text: "Стили библиотеки уже содержат токены. Отдельно их можно подключить из ebobo-ui/tokens.css. Значения доступны в ebobo-ui/tokens.json и в TypeScript.",
        code: 'import { colors, controlHeights, controlShadows, buttonGradient, font, icons, radii, spacing } from "ebobo-ui/tokens";',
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
  mcp,
];
export const sections = [guides[0], index, ...guides.slice(1)];
export const pages = [...sections, ...components];

export function pageMarkdown(page: Page, example?: Example) {
  const blocks = ["# " + page.title, page.description];
  if (page === index) blocks.push(components.map((c) => `- [${c.title}](${website}${c.path}/)`).join("\n"));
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
