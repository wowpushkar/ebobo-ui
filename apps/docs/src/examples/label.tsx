import { Input, Label } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="example-company">Компания</Label>
      <Input id="example-company" placeholder="Название" />
    </div>
  );
}
