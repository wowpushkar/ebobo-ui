import { Carousel } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Переключаемые слайды со стрелками и индикаторами. Поддерживает свайп, автопрокрутку и разные переходы. */
const meta = {
  title: "Компоненты/Отображение данных/Carousel",
  component: Carousel,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Carousel arrows className="catalog-control">
      <div><div className="catalog-slide">Обзор проекта</div></div>
      <div><div className="catalog-slide">Задачи команды</div></div>
      <div><div className="catalog-slide">Итоги спринта</div></div>
    </Carousel>
  ),
};
