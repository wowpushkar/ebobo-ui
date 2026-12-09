import { Pagination } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Постраничная навигация, выбор размера страницы и переход по номеру. */
const meta = {
  title: "Компоненты/Навигация/Pagination",
  component: Pagination,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Pagination defaultCurrent={2} total={142} pageSizeOptions={[10, 20, 50]} showSizeChanger />
  ),
};
