import { Progress } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="grid max-w-sm gap-2">
      <span className="text-sm">Выгрузка отчёта · 68%</span>
      <Progress value={68} aria-label="Выгрузка отчёта" />
    </div>
  );
}
