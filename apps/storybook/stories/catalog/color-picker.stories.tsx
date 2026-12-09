import { ColorPicker } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Выбор цвета в HEX, RGB или HSB. Поддерживает готовые палитры и градиенты. */
const meta = {
  title: "Компоненты/Ввод данных/ColorPicker",
  component: ColorPicker,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="story-row">
      <span>Цвет метки</span>
      <ColorPicker
        defaultValue="#737373"
        showText
        presets={[{ label: "Палитра команды", colors: ["#171717", "#737373", "#a3a3a3", "#bf633e"] }]}
      />
    </div>
  ),
};
