import { Checkbox, Label } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-4">
      <Label>
        <Checkbox defaultChecked />
        Выполнены
      </Label>
      <Label>
        <Checkbox />В работе
      </Label>
      <Label>
        <Checkbox defaultChecked="indeterminate" />
        Часть заказов
      </Label>
    </div>
  );
}
