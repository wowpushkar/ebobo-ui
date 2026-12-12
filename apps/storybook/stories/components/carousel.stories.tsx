import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Carousel",
  id: "компоненты-компоновка-carousel",
  component: Carousel,
  parameters: { docs: { description: { component: "Прокручиваемая последовательность карточек. Стрелки переключают слайд, жест перетаскивает дорожку.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@ebobo/ui";


export function Example() {
  return (
    <Carousel className="mx-12 w-full max-w-[190px]" aria-label="Сводки">
      <CarouselContent>{["Выручка", "Заказы", "Средний чек"].map((item) => <CarouselItem key={item}><div className="grid h-24 place-items-center rounded-lg border bg-muted text-sm">{item}</div></CarouselItem>)}</CarouselContent>
      <CarouselPrevious aria-label="Предыдущий слайд" /><CarouselNext aria-label="Следующий слайд" />
    </Carousel>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Carousel className="mx-12 w-full max-w-[190px]" aria-label="Сводки">
      <CarouselContent>{["Выручка", "Заказы", "Средний чек"].map((item) => <CarouselItem key={item}><div className="grid h-24 place-items-center rounded-lg border bg-muted text-sm">{item}</div></CarouselItem>)}</CarouselContent>
      <CarouselPrevious aria-label="Предыдущий слайд" /><CarouselNext aria-label="Следующий слайд" />
    </Carousel>
  ),
};
