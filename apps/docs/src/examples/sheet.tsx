import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@ebobo/ui";

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Открыть заказ</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Заказ № 1024</SheetTitle>
          <SheetDescription>В работе · Интернет-магазин</SheetDescription>
        </SheetHeader>
        <p className="px-4 text-sm">Сумма заказа · 12 000 ₽</p>
      </SheetContent>
    </Sheet>
  );
}
