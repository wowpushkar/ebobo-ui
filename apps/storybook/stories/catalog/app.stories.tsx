import { App, Button, useFeedback } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

function AppAction() {
  const { message } = useFeedback();

  return <Button onClick={() => void message.success("Изменения сохранены")}>Сохранить</Button>;
}

/** Создаёт контекст для уведомлений, коротких сообщений и диалогов. `UiProvider` уже включает этот контекст. */
const meta = {
  title: "Компоненты/Настройка/App",
  component: App,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <App>
      <AppAction />
    </App>
  ),
};
