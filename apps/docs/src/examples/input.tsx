import { Input, Label } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="example-email">Рабочая почта</Label>
      <Input
        id="example-email"
        type="email"
        placeholder="name@example.org"
        autoComplete="email"
      />
    </div>
  );
}
