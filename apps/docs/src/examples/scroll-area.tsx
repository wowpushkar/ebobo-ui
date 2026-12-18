import { ScrollArea } from "@ebobo/ui";

export default function Example() {
  return (
    <ScrollArea className="h-36 w-56 rounded-lg border">
      <ul className="grid gap-2 p-3 text-sm">
        {Array.from({ length: 10 }, (_, index) => (
          <li key={index}>Заказ № {1024 + index}</li>
        ))}
      </ul>
    </ScrollArea>
  );
}
