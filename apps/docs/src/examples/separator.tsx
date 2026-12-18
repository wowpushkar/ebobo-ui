import { Separator } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="flex h-8 items-center gap-3 text-sm">
      Заказы
      <Separator orientation="vertical" />
      Отчёты
    </div>
  );
}
