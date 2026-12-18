import { Label, Textarea } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="example-note">Комментарий</Label>
      <Textarea
        id="example-note"
        rows={3}
        maxLength={200}
        placeholder="Уточни детали заказа"
      />
    </div>
  );
}
