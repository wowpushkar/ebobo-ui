import { useState } from "react";
import { Button, Input, Label } from "@ebobo/ui";

export default function Example() {
  const [valid, setValid] = useState(false);
  return (
    <form className="grid max-w-sm gap-2" autoComplete="on"
      onInput={() => setValid(false)}
      onSubmit={event => {
        event.preventDefault();
        setValid(true);
      }}>
      <Label htmlFor="example-email">Рабочая почта</Label>
      <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
        <Input
          id="example-email"
          name="email"
          type="email"
          placeholder="name@example.org"
          autoComplete="email"
          required
        />
        <Button type="submit" variant="outline">{valid ? "Готово" : "Проверить"}</Button>
      </div>
    </form>
  );
}
