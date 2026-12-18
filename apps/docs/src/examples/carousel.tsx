import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@ebobo/ui";

export default function Example() {
  return (
    <Carousel className="mx-12 w-full max-w-[190px]" aria-label="Сводки">
      <CarouselContent>
        {["Выручка", "Заказы", "Средний чек"].map((item) => (
          <CarouselItem key={item}>
            <div className="grid h-24 place-items-center rounded-lg border bg-muted text-sm">
              {item}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious aria-label="Предыдущий слайд" />
      <CarouselNext aria-label="Следующий слайд" />
    </Carousel>
  );
}
