import { Label, RadioGroup, RadioGroupItem } from "@ebobo/ui";

export default function Example() {
  return (
    <RadioGroup aria-label="Формат экспорта" defaultValue="csv">
      <Label>
        <RadioGroupItem value="csv" />
        CSV
      </Label>
      <Label>
        <RadioGroupItem value="json" />
        JSON
      </Label>
    </RadioGroup>
  );
}
