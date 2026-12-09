import { Rate } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Оценка по шкале. Поддерживает половины звезды, подсказки и режим чтения. */
const meta = {
  title: "Компоненты/Ввод данных/Rate",
  component: Rate,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="story-row">
      <span>Оценка работы</span>
      <Rate aria-label="Оценка работы" allowHalf defaultValue={3.5} tooltips={["Плохо", "Слабо", "Нормально", "Хорошо", "Отлично"]} />
    </div>
  ),
};
