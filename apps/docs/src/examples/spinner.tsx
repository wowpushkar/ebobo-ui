import { Button, Spinner } from "@ebobo/ui";

export default function Example() {
  return (
    <Button disabled>
      <Spinner aria-label="Загрузка" />
      Собираем отчёт
    </Button>
  );
}
