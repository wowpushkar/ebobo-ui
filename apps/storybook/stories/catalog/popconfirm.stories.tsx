import { Popconfirm, Button, useFeedback } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Компактное подтверждение рядом с действием. Поддерживает асинхронный обработчик. */
const meta = {
  title: "Компоненты/Обратная связь/Popconfirm",
  component: Popconfirm,
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  name: "Пример",
  render: function ConfirmArchive() {
    const { message } = useFeedback();

    return (
      <Popconfirm
        title="Архивировать проект?"
        description="Проект можно будет восстановить из архива."
        okText="Архивировать"
        cancelText="Отмена"
        onConfirm={() => { void message.success("Проект в архиве"); }}
      >
        <Button variant="outline">Архивировать</Button>
      </Popconfirm>
    );
  },
};
