import { Badge } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>В работе</Badge>
      <Badge variant="secondary">Новый</Badge>
      <Badge variant="outline">Выполнен</Badge>
      <Badge variant="destructive">Отменён</Badge>
    </div>
  );
}
