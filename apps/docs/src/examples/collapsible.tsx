import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@ebobo/ui";

export default function Example() {
  return (
    <Collapsible className="grid max-w-xs gap-2">
      <CollapsibleTrigger asChild>
        <Button variant="outline">Детали заказа</Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-lg border p-3 text-sm">
        Интернет-магазин · 12 000 ₽
      </CollapsibleContent>
    </Collapsible>
  );
}
