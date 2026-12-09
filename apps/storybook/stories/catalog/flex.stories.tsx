import { Flex, Tag } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Раскладка с управлением направлением, выравниванием, промежутками и переносом. */
const meta = {
  title: "Компоненты/Компоновка/Flex",
  component: Flex,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Flex align="center" justify="space-between" gap="small" wrap className="catalog-reading">
      <strong>Проект «Атлас»</strong>
      <Flex gap="small" wrap>
        <Tag>В работе</Tag>
        <Tag>Дизайн</Tag>
      </Flex>
    </Flex>
  ),
};
