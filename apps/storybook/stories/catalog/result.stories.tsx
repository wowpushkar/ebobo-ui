import { Result, Button } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Итог операции или состояние страницы с заголовком, пояснением и действиями. */
const meta = {
  title: "Компоненты/Обратная связь/Result",
  component: Result,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Result
      status="success"
      title="Проект создан"
      subTitle="Команда получила приглашения. Можно добавить первые задачи."
      extra={<Button>Перейти к проекту</Button>}
    />
  ),
};
