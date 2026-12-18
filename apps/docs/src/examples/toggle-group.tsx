import { ToggleGroup, ToggleGroupItem } from "@ebobo/ui";

export default function Example() {
  return (
    <ToggleGroup type="single" variant="outline" defaultValue="revenue" aria-label="Метрика">
      <ToggleGroupItem value="revenue">Выручка</ToggleGroupItem>
      <ToggleGroupItem value="orders">Заказы</ToggleGroupItem>
    </ToggleGroup>
  );
}
