import { Input, Label } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="new-password">Новый пароль</Label>
      <Input
        id="new-password"
        name="new-password"
        type="password"
        autoComplete="new-password"
        placeholder="Введите новый пароль"
      />
    </div>
  );
}
