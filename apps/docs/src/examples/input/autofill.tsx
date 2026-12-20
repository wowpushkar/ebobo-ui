import { useState } from "react";
import { Button, Input, Label } from "@ebobo/ui";

export default function Example() {
  const [checked, setChecked] = useState(false);
  return (
    <form className="grid w-full max-w-sm gap-4" autoComplete="on"
      onInput={() => setChecked(false)}
      onSubmit={event => {
        event.preventDefault();
        setChecked(true);
      }}>
      <div className="grid gap-2">
        <Label htmlFor="contact-name">Имя и фамилия</Label>
        <Input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Анна Петрова" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-email">Электронная почта</Label>
        <Input id="contact-email" name="email" type="email" autoComplete="email" placeholder="name@example.org" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-tel">Телефон</Label>
        <Input id="contact-tel" name="tel" type="tel" autoComplete="tel" mask="phone-ru" placeholder="+7 (900) 000-00-00" required />
      </div>
      <Button type="submit">{checked ? "Формат верный" : "Проверить данные"}</Button>
    </form>
  );
}
