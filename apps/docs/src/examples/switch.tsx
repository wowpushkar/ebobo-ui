import { Label, Switch } from "@ebobo/ui";

export default function Example() {
  return (
    <Label htmlFor="compare-switch">
      <Switch id="compare-switch" defaultChecked />
      Сравнить с прошлым периодом
    </Label>
  );
}
