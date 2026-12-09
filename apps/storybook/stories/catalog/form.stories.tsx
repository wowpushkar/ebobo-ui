import { Form, Button, Input, useFeedback } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Управляет значениями, валидацией и отправкой формы. Поддерживает динамические поля через `Form.List`. Типы `FormProps` и `FormItemProps` доступны из `@ebobo/ui`. */
const meta = {
  title: "Компоненты/Ввод данных/Form",
  component: Form,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: function ProjectForm() {
    const { message } = useFeedback();

    return (
      <Form<{ project: string }>
        layout="vertical"
        className="catalog-control"
        onFinish={({ project }) => void message.success(`Проект «${project}» создан`)}
      >
        <Form.Item name="project" label="Название проекта" rules={[{ required: true, message: "Введи название" }]}>
          <Input placeholder="Атлас" />
        </Form.Item>
        <Button htmlType="submit">Создать</Button>
      </Form>
    );
  },
};
