import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@ebobo/ui";

export default function Example() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Выручка</CardTitle>
        <CardDescription>Последние 30 дней</CardDescription>
      </CardHeader>
      <CardContent>
        <strong className="text-2xl tabular-nums">692 180 ₽</strong>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm" asChild>
          <a href={import.meta.env.BASE_URL + "meridian.html#report"}>Открыть отчёт</a>
        </Button>
      </CardFooter>
    </Card>
  );
}
