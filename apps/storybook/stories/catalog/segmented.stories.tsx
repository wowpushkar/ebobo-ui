import { Segmented } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Переключает режимы отображения или фильтры. Поддерживает подписи, иконки и блокировку отдельных вариантов. */
const meta = {
  title: "Компоненты/Отображение данных/Segmented",
  component: Segmented,
  args: {
    "aria-label": "Вид проекта",
    defaultValue: "list",
    options: [
      { label: "Список", value: "list" },
      { label: "Доска", value: "board" },
      { label: "Календарь", value: "calendar" },
    ],
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
};
