import { InputNumber } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Числовое поле с шагом, пределами, форматированием и клавиатурным вводом. */
const meta = {
  title: "Компоненты/Ввод данных/InputNumber",
  component: InputNumber,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <label className="story-row">
      Оценка в часах
      <InputNumber min={0} max={40} step={0.5} defaultValue={4} />
    </label>
  ),
};
