import { colors, type ColorScheme } from "@ebobo/tokens";

const tokens = [
  { key: "background", label: "Фон" },
  { key: "foreground", label: "Основной текст" },
  { key: "surface", label: "Поверхность" },
  { key: "subtle", label: "Приглушённая заливка" },
  { key: "subtleHover", label: "Наведение на приглушённый фон" },
  { key: "mutedForeground", label: "Второстепенный текст" },
  { key: "input", label: "Граница поля" },
  { key: "primary", label: "Основное действие" },
  { key: "primaryForeground", label: "Текст на основном действии" },
  { key: "primaryHover", label: "Наведение на основное действие" },
  { key: "primaryActive", label: "Нажатие на основное действие" },
  { key: "border", label: "Граница" },
  { key: "ring", label: "Фокус" },
  { key: "danger", label: "Ошибка" },
] as const;

const schemes: { scheme: ColorScheme; title: string }[] = [
  { scheme: "light", title: "Светлая" },
  { scheme: "dark", title: "Тёмная" },
];

export function ColorTokens() {
  return (
    <div className="theme-palettes">
      {schemes.map(({ scheme, title }) => (
        <section className="theme-palette" aria-label={title} key={scheme}>
          <strong>{title}</strong>
          <ul className="theme-token-list">
            {tokens.map(({ key, label }) => {
              const cssName = key.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase());
              const color = colors[scheme][key];

              return (
                <li className="theme-token" key={key}>
                  <span className="theme-swatch" style={{ backgroundColor: color }} aria-hidden="true" />
                  <span>{label}<code>--ebobo-{cssName}</code></span>
                  <code>{color}</code>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
