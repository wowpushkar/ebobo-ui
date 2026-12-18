import { useState } from "react";
import { Button } from "@ebobo/ui";

export default function Example() {
  const [status, setStatus] = useState("");
  return (
    <div className="relative flex flex-wrap items-center justify-center gap-2">
      <Button onClick={() => setStatus("Сохранено")}>Сохранить</Button>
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
