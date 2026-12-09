import { Slider } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Перемещает значение или диапазон по шкале. Есть метки и настройка шага. */
const meta = {
  title: "Компоненты/Ввод данных/Slider",
  component: Slider,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="catalog-control">
      <p>Оценка задачи в часах</p>
      <Slider
        range
        ariaLabelForHandle={["Минимум часов", "Максимум часов"]}
        min={0}
        max={8}
        defaultValue={[2, 6]}
        marks={{ 0: "0 ч", 4: "4 ч", 8: "8 ч" }}
      />
    </div>
  ),
};
