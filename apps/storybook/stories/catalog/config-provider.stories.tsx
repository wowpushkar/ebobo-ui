import { ConfigProvider, Button } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Локально переопределяет настройки Ant Design. В примере меняется только радиус контролов внутри вложенного провайдера. */
const meta = {
  title: "Компоненты/Настройка/ConfigProvider",
  component: ConfigProvider,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="story-row">
      <Button variant="outline">Радиус Ebobo UI</Button>
      <ConfigProvider theme={{ token: { borderRadius: 16 } }}>
        <Button variant="outline">Локальный радиус</Button>
      </ConfigProvider>
    </div>
  ),
};
