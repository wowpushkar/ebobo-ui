import { Button, useFeedback } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Краткое сообщение о результате действия. Вызывается через `useFeedback().message` внутри `UiProvider`. */
const meta = {
  title: "Компоненты/Обратная связь/Message",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Успех и ошибка",
  render: function MessageExample() {
    const { message } = useFeedback();

    return (
      <div className="story-row">
        <Button onClick={() => void message.success("Изменения сохранены")}>Сохранить</Button>
        <Button variant="outline" onClick={() => void message.error("Не удалось сохранить изменения")}>
          Показать ошибку
        </Button>
      </div>
    );
  },
};
