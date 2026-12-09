import { Input } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Нативное текстовое поле Ant Design. Включает `Input.Password`, `Input.TextArea`, `Input.Search` и `Input.OTP`. */
const meta = {
  title: "Компоненты/Ввод данных/Input",
  component: Input,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="story-form">
      <label>Имя проекта <Input placeholder="Атлас" allowClear /></label>
      <label>Пароль <Input.Password placeholder="Введите пароль" /></label>
      <label>Заметка <Input.TextArea rows={3} placeholder="Что изменилось?" /></label>
      <Input.OTP aria-label="Код подтверждения" length={4} />
    </div>
  ),
};
