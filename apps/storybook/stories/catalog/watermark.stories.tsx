import { Watermark, Card } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Наносит текстовый или графический водяной знак на содержимое контейнера. */
const meta = {
  title: "Компоненты/Обратная связь/Watermark",
  component: Watermark,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Watermark content={["Черновик", "Внутренний документ"]} className="catalog-reading">
      <Card title="План проекта" style={{ minHeight: 180 }}>
        В первом спринте команда проверит доступы и согласует макеты.
      </Card>
    </Watermark>
  ),
};
