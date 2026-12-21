import { Badge } from "@ebobo/ui";
import type { PaletteColor } from "@ebobo/tokens";

const statuses = {
  gray: "Черновик",
  red: "Ошибка",
  orange: "Задержка",
  yellow: "Ожидает",
  green: "Оплачено",
  teal: "В пути",
  cyan: "Новое",
  blue: "В работе",
  purple: "Проверка",
  pink: "Возврат",
} satisfies Record<PaletteColor, string>;

export default function Example() {
  return (
    <div className="grid w-full max-w-sm grid-cols-[0.75fr_1fr_1fr] items-center gap-x-2 gap-y-3">
      <span className="font-mono text-xs text-muted-foreground">color</span>
      <span className="font-mono text-xs text-muted-foreground">soft</span>
      <span className="font-mono text-xs text-muted-foreground">solid</span>
      {(Object.keys(statuses) as PaletteColor[]).map(color => (
        <div key={color} className="contents">
          <code className="text-xs">{color}</code>
          <Badge variant="soft" color={color}>{statuses[color]}</Badge>
          <Badge variant="solid" color={color}>{statuses[color]}</Badge>
        </div>
      ))}
    </div>
  );
}
