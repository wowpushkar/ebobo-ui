import { palette } from "@ebobo/tokens";
import { installation, mcp, website } from "./access.ts";
import { changelog } from "./changelog.ts";
import { descriptions } from "./descriptions.ts";

export type Prop = { name: string; type: string; required: boolean; initial?: string };
export type Part = { name: string; props: Prop[] };
export type Demo = { id: string; title: string; text: string; code: string };
export type Example = { code: string; imports: string; parts: Part[]; demos?: Demo[] };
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

export const latest = components.filter(({ slug }) => ["badge", "button", "switch", "icon", "slider"].includes(slug));
export const index: Page = {
  slug: "components",
  title: "Компоненты",
  path: "/docs/components",
  description: `${components.length} компонентов и примеров для React. В «Конструкторе» меняй свойства и копируй код. Во вкладке «Все варианты» сравни значения одного свойства при одинаковых настройках темы и иконок.`,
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
      "Настрой тему, режим и иконки для всего каталога. В теме vanilla-pizda можно редактировать градиент. Скопируй настройки в EboboProvider своего проекта.",
    sections: [
      { id: "settings", title: "Настройки" },
      {
        id: "provider",
        title: "EboboProvider",
        text: "monochrome следует за ОС и меняет чёрный акцент на белый в тёмном режиме. blue-pidorok запускается в тёмном режиме с синим акцентом #2563EB. vanilla-pizda открывается в светлом режиме с пастельным mesh-градиентом. Свой цвет accent в HEX заменяет заливку темы, а null возвращает её.",
        code: '<EboboProvider theme="monochrome" iconPack="lucide" iconStroke={2}>\n  <App />\n</EboboProvider>',
      },
      {
        id: "local-theme",
        title: "Тема компонента",
        text: "На странице компонента выбери тему над примером. Она действует только в области просмотра, включая меню и диалоги. Вариант «из проекта» возвращает настройки каталога. Для своего блока используй EboboProvider с параметром scoped.",
        code: '<EboboProvider scoped theme="vanilla-pizda">\n  <Button>В корзину</Button>\n</EboboProvider>',
      },
      {
        id: "mesh",
        title: "Пастельный mesh-градиент",
        text: "В настройках vanilla-pizda открой «Редактор градиента». Нажми «Случайный градиент» или открой «Подбор палитры», чтобы выбрать опорный цвет, закрепить оттенки и настроить схему. Перетаскивай пятна или сдвигай их стрелками на 1%, с Shift — на 10%. Во вкладке «Фон» меняй три цвета, угол и положение центра. Настройки попадут в свойство mesh в коде выше. Цвета можно задать и через CSS.",
        language: "css",
        code: `[data-ebobo-palette="vanilla-pizda"] {
  --ebobo-mesh-sky: #c8ecff;
  --ebobo-mesh-lavender: #b5a4fc;
  --ebobo-mesh-vanilla: #fff8c7;
  --ebobo-mesh-peach: #ffb59d;
  --ebobo-mesh-pink: #ffbadb;
}`,
      },
      {
        id: "mesh-hover",
        title: "Эффект при наведении",
        text: "По умолчанию кнопки светлеют. В редакторе можно выбрать затемнение или перелив градиента. При 1× цикл длится 4,8 секунды. Интенсивность задаёт размах движения пятен. Пока меняешь значения, смотри на кнопку «В корзину». При 0% или уменьшении движения в ОС вместо перелива остаётся осветление.",
        code: `<EboboProvider theme="vanilla-pizda"
  mesh={{ hover: "flow", speed: 1.5, intensity: 80 }}>
  <Button>В корзину</Button>
</EboboProvider>`,
      },
      {
        id: "buttons",
        title: "Основная кнопка",
        text: "Вариант primary наследует заливку темы. В vanilla-pizda это mesh-градиент, в остальных темах — сплошной цвет. Градиент можно включить через buttonGradient в EboboProvider и переопределить через gradient у отдельной кнопки. Свойство hover задаёт осветление или затемнение этой кнопки независимо от темы.",
        code: `<EboboProvider theme="blue-pidorok" buttonGradient>
  <Button variant="primary">Сохранить</Button>
  <Button gradient={false} hover="darken">Продолжить</Button>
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
        text: "Передай CSS-стек в fontFamily. Файлы фирменного шрифта подключает приложение. Во всех темах базовый радиус равен 16 px. Параметр radius меняет его для всего проекта. В режиме compact основные поля и кнопки становятся ниже.",
      },
    ],
  },
  {
    slug: "tokens",
    title: "Токены",
    path: "/docs/tokens",
    description:
      "Цвета, градиенты, шрифты и размеры Ebobo UI. Все три темы используют общие имена CSS-переменных.",
    sections: [
      {
        id: "palette",
        title: "Палитра",
        text: "10 цветов по 11 оттенков. Выбери формат и нажми на образец, чтобы скопировать значение. Оттенки от 50 до 950 одинаковы во всех темах.",
      },
      {
        id: "colors",
        title: "Цвета темы",
        text: "Нажми на образец, чтобы скопировать CSS-переменную. Образцы показывают текущую тему.",
      },
      {
        id: "mesh-tokens",
        title: "Параметры градиента",
        text: "В EboboProvider передай объект mesh. Свойство hover принимает lighten (осветление по умолчанию), darken (затемнение) или flow (перелив). Прежнее значение shade тоже включает затемнение. Скорость speed от 0,25 до 3 с шагом 0,05, по умолчанию 1. Интенсивность intensity от 0 до 200 с шагом 1, по умолчанию 100. В CSS значение --ebobo-mesh-speed совпадает со speed, а --ebobo-mesh-intensity равно intensity / 100.",
        code: 'import { defaultMesh, meshBounds, type MeshSettings } from "ebobo-ui/tokens";',
        language: "ts",
      },
      {
        id: "primary-shadow", title: "Тень основной кнопки",
        text: "Токен controlShadows.primary по умолчанию использует ту же тень shadow-xs, что и outline. Смещение вниз — 1 px, размытие — 2 px, непрозрачность чёрного — 5%. Цвет заливки на тень не влияет.",
        code: "box-shadow: var(--ebobo-shadow-primary);", language: "css",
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
        code: 'import { themes, colors, palette, controlHeights, controlShadows, buttonGradient, font, icons, radii, spacing } from "ebobo-ui/tokens";\n\nconst paid = palette.green[700];',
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
  changelog,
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
      if (page.slug === "tokens" && section.id === "palette") {
        blocks.push("CSS — var(--ebobo-blue-500). TypeScript — palette.blue[500].");
        blocks.push(Object.entries(palette).map(([name, shades]) =>
          "- " + name + " · " + Object.entries(shades).map(([step, hex]) => step + " " + hex).join(", ")
        ).join("\n"));
      }
      if (section.code)
        blocks.push(["```" + (section.language ?? "tsx"), section.code, "```"].join("\n"));
    }
  if (example) {
    blocks.push("## Пример", ["```tsx", example.code, "```"].join("\n"));
    for (const demo of example.demos ?? []) {
      blocks.push("## " + demo.title, demo.text, ["```tsx", demo.code, "```"].join("\n"));
    }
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
