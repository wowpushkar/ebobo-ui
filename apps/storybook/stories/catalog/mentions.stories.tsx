import { Mentions } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Вставляет упоминания из списка подсказок. Можно настроить префикс и фильтрацию. */
const meta = {
  title: "Компоненты/Ввод данных/Mentions",
  component: Mentions,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Mentions
      aria-label="Комментарий"
      className="catalog-control"
      rows={3}
      placeholder="Введи @, чтобы упомянуть коллегу"
      options={[{ label: "Анна", value: "anna" }, { label: "Денис", value: "denis" }]}
    />
  ),
};
