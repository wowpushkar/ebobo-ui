import { useState } from "react";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@ebobo/ui";

export default function Example() {
  const [action, setAction] = useState("");
  return (
    <div className="grid w-full max-w-xs gap-3">
      <Command className="rounded-lg border">
        <CommandInput aria-label="Поиск команды" placeholder="Найди действие" />
        <CommandList>
          <CommandEmpty>Подходящих действий нет</CommandEmpty>
          {["Открыть заказы", "Новый отчёт", "Настройки"].map((item) => (
            <CommandItem key={item} onSelect={() => setAction(item)}>
              {item}
            </CommandItem>
          ))}
        </CommandList>
      </Command>
      <output className="text-sm text-muted-foreground">
        {action ? "Выбрано — " + action : "Выбери действие стрелками и нажми Enter"}
      </output>
    </div>
  );
}
