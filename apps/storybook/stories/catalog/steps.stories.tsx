import { Steps } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Показывает этапы и текущий шаг. Колбэк `onChange` позволяет переходить между этапами. */
const meta = {
  title: "Компоненты/Навигация/Steps",
  component: Steps,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Steps
      className="catalog-reading"
      current={1}
      items={[
        { title: "Проект", content: "Параметры" },
        { title: "Команда", content: "Приглашения" },
        { title: "Проверка", content: "Доступы" },
      ]}
    />
  ),
};
