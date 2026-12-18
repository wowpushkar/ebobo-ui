import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@ebobo/ui";

export default function Example() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput type="number" min={0} placeholder="0" aria-label="Бюджет" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>₽</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  );
}
