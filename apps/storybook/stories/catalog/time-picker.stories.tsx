import { TimePicker } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Выбор времени с разными форматами, шагом и ограничениями. Есть `TimePicker.RangePicker`. */
const meta = {
  title: "Компоненты/Ввод данных/TimePicker",
  component: TimePicker,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="story-row">
      <TimePicker aria-label="Начало встречи" placeholder="Начало встречи" format="HH:mm" minuteStep={15} />
      <TimePicker.RangePicker format="HH:mm" placeholder={["Начало", "Конец"]} />
    </div>
  ),
};
