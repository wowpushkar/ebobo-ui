import { Button, ButtonGroup } from "@ebobo/ui";

export default function Example() {
  return (
    <ButtonGroup aria-label="Действия с отчётом">
      <Button variant="outline">Скачать</Button>
      <Button variant="outline">Поделиться</Button>
    </ButtonGroup>
  );
}
