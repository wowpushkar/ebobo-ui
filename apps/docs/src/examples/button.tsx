import { useState } from "react";
import { Button } from "@ebobo/ui";
import { Check } from "@ebobo/ui/icons";

export default function Example() {
  const [status, setStatus] = useState("");
  return (
    <div className="relative flex flex-wrap items-center justify-center gap-2">
      <Button variant="primary" onClick={() => setStatus("Сохранено")}><Check /> Сохранить</Button>
      <Button variant="outline" onClick={() => setStatus("Изменения отменены")}>
        Отмена
      </Button>
      <Button variant="destructive" onClick={() => setStatus("Удалено")}>
        Удалить
      </Button>
      <Button variant="link" asChild>
        <a href="#playground">Подробнее</a>
      </Button>
      <output className="absolute top-full mt-2 text-sm text-muted-foreground">{status}</output>
    </div>
  );
}
