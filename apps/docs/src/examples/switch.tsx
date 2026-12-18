import { Label, Switch } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="grid grid-cols-2 place-items-center gap-x-8 gap-y-5">
      <Label htmlFor="switch-default">Обычный</Label>
      <Label htmlFor="switch-ios">iOS 26</Label>
      <Switch id="switch-default" defaultChecked />
      <Switch id="switch-ios" variant="ios" defaultChecked />
      <Switch size="sm" aria-label="Обычный, малый" />
      <Switch variant="ios" size="sm" aria-label="iOS 26, малый" />
    </div>
  );
}
