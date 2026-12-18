import { Alert, AlertDescription, AlertTitle } from "@ebobo/ui";
import { Info } from "@ebobo/ui/icons";

export default function Example() {
  return (
    <Alert className="max-w-md">
      <Info />
      <AlertTitle>Данные обновлены</AlertTitle>
      <AlertDescription>В отчёт включены последние заказы.</AlertDescription>
    </Alert>
  );
}
