import { repo, website } from "./access.ts";
import type { Page } from "./catalog.ts";

type Change = [title: string, path: string, text: string];
type Release = {
  version: string;
  date: string;
  groups: { title: string; changes: Change[] }[];
};

export const releases: Release[] = [
  {
    version: "0.6.0", date: "2026-12-21",
    groups: [
      {
        title: "Палитра и статусы",
        changes: [
          ["Палитра", "/docs/tokens/#palette", "Добавили 10 цветов по 11 оттенков от 50 до 950. Нажми на образец, чтобы скопировать CSS-переменную, HEX или выражение TypeScript. Все 110 значений доступны в `ebobo-ui/tokens` и JSON."],
          ["Badge", "/docs/components/badge/#colors", "Свойство `color` выбирает цвет статуса. Вариант `soft` сочетает мягкий фон с тонкой обводкой. Текст чёрный в светлой теме и белый в тёмной, непрозрачность 85%. Для сплошной заливки выбери `solid`."],
          ["Конструктор Badge", "/docs/components/badge/#playground", "Выбери цвет и сравни варианты заливки. В «Меридиане» цветные метки показывают статусы заказов."],
        ],
      },
      {
        title: "Кнопки и темы",
        changes: [
          ["Button", "/docs/components/button/#hover", "По умолчанию кнопки светлеют при наведении. Свойство `hover=\"lighten\"` или `hover=\"darken\"` переопределяет эффект темы для отдельной кнопки."],
          ["Градиент", "/docs/theming/#mesh-hover", "Редактор предлагает осветление, затемнение и перелив. Чтобы сохранить прежний перелив, укажи `mesh={{ hover: \"flow\" }}` у провайдера."],
          ["Скругления", "/docs/tokens/#layout", "Базовый радиус теперь 16 px во всех темах. Явно заданный радиус сохраняется. Кнопка выбора режима повторяет контур подложки с учётом отступа."],
          ["Каталог и MCP", "/docs/mcp/", "Добавили примеры статусов и эффектов наведения, дополнили справку по токенам. На страницах каталога и в генераторе обновили компактный логотип."],
        ],
      },
    ],
  },
  {
    version: "0.5.0", date: "2026-12-20",
    groups: [
      {
        title: "Новые возможности",
        changes: [
          ["Генератор градиентов", "/gradient/", "Выбери опорный цвет и одну из четырёх схем. Настрой разброс оттенков, светлоту и насыщенность. Замки сохраняют выбранные цвета, а фон можно подбирать автоматически."],
          ["Случайный градиент", "/docs/theming/#mesh", "В генераторе и редакторе темы можно менять палитру одним нажатием и отменять изменения. Положение и размер пятен сохраняются. Результат можно применить к теме, скачать или скопировать в CSS и `EboboProvider`."],
          ["Slider", "/docs/components/slider/", "Добавили риски и подписи. `marks` задаёт значения, `dots` показывает шаги, `included` выделяет диапазон, `showLabels` управляет подписями. При `step={null}` бегунок останавливается только на отметках и границах шкалы. Нажатие на подпись перемещает ближайший бегунок."],
          ["Input · Пароль", "/docs/components/input/#password", "Кнопка с глазом показывает и скрывает пароль, сохраняя курсор и выделение. Чтобы убрать кнопку, передай `passwordToggle={false}`."],
          ["Input · Телефон", "/docs/components/input/#autofill", "Для `type=\"tel\"` появилась маска `mask=\"phone-ru\"`. Она форматирует номера при вводе и вставке. Можно начать с +7, с 8 или ввести десять цифр."],
        ],
      },
      {
        title: "Внешний вид и исправления",
        changes: [
          ["Button", "/docs/components/button/", "Убрали белый контур у основной кнопки. Теперь у `primary` и `outline` одинаковая лёгкая тень `shadow-xs`, в том числе при градиентной заливке."],
          ["Switch", "/docs/components/switch/", "В Vanilla у белого бегунка появилась лёгкая тень, а у дорожки её больше нет. В светлом и тёмном режимах фон выключенного переключателя совпадает с вариантом iOS 26."],
          ["Фокус", "/docs/tokens/#colors", "Рамка фокуса использует акцентный цвет без дополнительного затемнения. Внешнее кольцо снова полупрозрачное."],
          ["Calendar", "/docs/components/calendar/", "Заливка диапазона больше не перекрывает рамку выбранного дня в фокусе."],
          ["Badge", "/docs/components/badge/", "Убрали тонкие полосы по краям градиентных меток."],
          ["Bubble", "/docs/components/bubble/", "У сообщений с градиентом заливка доходит до края без повторяющихся полос."],
          ["Tooltip", "/docs/components/tooltip/#playground", "Стрелка стала вытянутым треугольником. При большом радиусе и выравнивании по краю у неё не выступают углы."],
        ],
      },
      {
        title: "Примеры и документация",
        changes: [
          ["Шесть примеров Slider", "/docs/components/slider/#zoom", "Добавили масштаб с полем ввода, диапазон цен с гистограммой, выбор качества видео, межбуквенный интервал, эквалайзер и время напоминания. У каждого примера есть код."],
          ["Девять типов Input", "/docs/components/input/#variants", "У каждого типа свои подписи, подсказки и атрибуты. Добавили форму для проверки автозаполнения с нативными типами полей, `name` и `autoComplete`. В конструкторе можно отключить маску и кнопку показа пароля."],
          ["Command", "/docs/components/command/", "Семь команд разделены на две группы. Добавили иконки, разделитель, поиск по ключевым словам и сочетания клавиш для быстрых действий."],
          ["Иконки", "/docs/icons/", "Для Lucide, Tabler и Hugeicons добавили `Eye`, `EyeOff`, `Shuffle` и `Undo`."],
          ["Каталог и MCP", "/docs/mcp/", "Новые примеры попадают в Markdown страницы и ответы MCP. Историю изменений можно получить через `docs-show` с идентификатором `changelog`."],
        ],
      },
    ],
  },
  {
    version: "0.4.0", date: "2026-12-18",
    groups: [
      {
        title: "Темы и конструктор компонентов",
        changes: [
          ["Локальные темы", "/docs/theming/#local-theme", "У трёх тем независимые режимы освещения. Через `EboboProvider scoped` можно оформить часть интерфейса вместе с её меню."],
          ["Редактор градиента", "/docs/theming/#mesh", "В Vanilla можно менять фон, размер и положение четырёх пятен, настраивать скорость и интенсивность перелива или выбрать затемнение."],
          ["Button и Switch", "/docs/components/button/", "Основная кнопка получила имя `primary` с поддержкой `default`. Заливка настраивается через `buttonGradient` или `gradient`. У Switch появился вариант `ios`."],
          ["Конструктор", "/docs/components/", "В 67 интерактивных примерах можно менять свойства и сравнивать варианты. Обновили примеры TSX и документацию MCP."],
        ],
      },
    ],
  },
];

export const releaseDate = (date: string) => new Date(date).toLocaleDateString("ru-RU", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});
export const releaseUrl = (version: string) => repo + "/releases/tag/v" + version;

export function releaseNotes(release: Release) {
  return release.groups.map(group => "### " + group.title + "\n\n" +
    group.changes.map(([title, link, text]) => "- [" + title + "](" + website + link + ") " + text).join("\n")
  ).join("\n\n");
}

export const changelog: Page = {
  slug: "changelog", path: "/docs/changelog", title: "Changelog",
  description: "История изменений Ebobo UI. Новые возможности, исправления и примеры по версиям.",
  sections: releases.map(release => ({
    id: "v" + release.version.replaceAll(".", "-"),
    title: "v" + release.version,
    text: releaseDate(release.date) + " · [GitHub](" + releaseUrl(release.version) + ")\n\n" + releaseNotes(release),
  })),
};
