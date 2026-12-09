import { Button, useFeedback } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Всплывающее уведомление с заголовком и описанием. Вызывается через `useFeedback().notification` внутри `UiProvider`. */
const meta = {
  title: "Компоненты/Обратная связь/Notification",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Отчёт готов",
  render: function NotificationExample() {
    const { notification } = useFeedback();

    return (
      <Button
        variant="outline"
        onClick={() => notification.info({
          title: "Отчёт готов",
          description: "Данные проекта «Атлас» за последнюю неделю обновлены.",
          placement: "topRight",
        })}
      >
        Проверить отчёт
      </Button>
    );
  },
};
