import { useState } from "react";
import { Button, Icon, NativeSelect, NativeSelectOption, type IconName } from "@ebobo/ui";
import * as glyphs from "@ebobo/ui/icons";
import { Download } from "@ebobo/ui/icons";

const names = Object.keys(glyphs) as IconName[];

export default function Example() {
  const [name, setName] = useState<IconName>("CalendarDays");
  return (
    <div className="grid gap-5 text-center">
      <div className="flex flex-wrap justify-center gap-1">
        {(["Search", "CalendarDays", "Bell", "ShoppingBag", "CreditCard", "Copy"] as const).map((role) => (
          <Button key={role} size="icon-sm" variant={role === name ? "secondary" : "ghost"}
            aria-label={role} aria-pressed={role === name} onClick={() => setName(role)}>
            <Icon name={role} />
          </Button>
        ))}
      </div>
      <div className="flex items-center justify-center gap-3">
        <Icon name={name} size={32} />
        <NativeSelect
          aria-label="Имя иконки"
          value={name}
          onChange={(event) => setName(event.target.value as IconName)}
        >
          {names.map((key) => (
            <NativeSelectOption key={key} value={key}>{key}</NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="outline"><Download /> Из темы</Button>
        <Button variant="outline" iconPack="tabler" iconStroke={1.5}>
          <Download /> Tabler · 1,5
        </Button>
      </div>
    </div>
  );
}
