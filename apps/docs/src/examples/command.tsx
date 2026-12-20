import { useState } from "react";
import {
  Command, CommandEmpty, CommandGroup, CommandInput, CommandItem,
  CommandList, CommandSeparator, CommandShortcut, Kbd,
} from "@ebobo/ui";
import {
  Box, CalendarDays, Check, FileChartColumn, LayoutDashboard, Plus, Settings2, ShoppingBag,
} from "@ebobo/ui/icons";

const actions = [
  { title: "Создать заказ", Icon: Plus, keywords: ["новый", "продажа"] },
  { title: "Добавить товар", Icon: Box, keywords: ["каталог", "продукт"] },
  { title: "Сформировать отчёт", Icon: FileChartColumn, keywords: ["отчет", "аналитика"] },
];

export default function Example() {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState("");
  const alt = typeof navigator !== "undefined" && navigator.platform.includes("Mac") ? "⌥" : "Alt+";

  function choose(title: string) {
    setPicked(title);
    setQuery("");
  }

  return (
    <Command className="h-auto w-full max-w-sm border shadow-sm" label="Команды Меридиана">
      <CommandInput
        aria-label="Поиск команды"
        placeholder="Поиск команд и разделов…"
        value={query}
        onValueChange={(value) => { setQuery(value); setPicked(""); }}
        onKeyDown={(event) => {
          if (query || !event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          const item = actions.find((_, i) => event.code === "Digit" + (i + 1));
          if (item) {
            event.preventDefault();
            choose(item.title);
          }
        }}
      />
      <CommandList className="max-h-80">
        <CommandEmpty>Ничего не найдено</CommandEmpty>
        <CommandGroup heading="Быстрые действия">
          {actions.map(({ title, Icon, keywords }, i) => (
            <CommandItem key={title} value={title} keywords={keywords} onSelect={choose}>
              <Icon /> {title}
              {!query && <CommandShortcut>{alt}{i + 1}</CommandShortcut>}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Разделы">
          <CommandItem onSelect={choose}><LayoutDashboard /> Сводка</CommandItem>
          <CommandItem onSelect={choose}><ShoppingBag /> Заказы</CommandItem>
          <CommandItem onSelect={choose}><CalendarDays /> Календарь</CommandItem>
          <CommandItem onSelect={choose}><Settings2 /> Настройки</CommandItem>
        </CommandGroup>
      </CommandList>
      <output className="flex min-h-9 items-center gap-1 border-t px-2 pt-1 text-xs text-muted-foreground">
        {picked ? <><Check size={14} /> Выбрано — {picked}</> : (
          <><Kbd>↑</Kbd><Kbd>↓</Kbd> Навигация <Kbd className="ml-auto">Enter</Kbd> Выбор</>
        )}
      </output>
    </Command>
  );
}
