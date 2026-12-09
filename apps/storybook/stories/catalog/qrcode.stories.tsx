import { QRCode } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Кодирует строку или ссылку в QR-код. Поддерживает Canvas, SVG и состояния обновления. */
const meta = {
  title: "Компоненты/Отображение данных/QRCode",
  component: QRCode,
  args: { value: "https://example.com/projects/atlas", type: "svg", size: 140 },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
};
