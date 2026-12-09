import { useState } from "react";
import { Modal, Button } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Диалог с фокусом и блокировкой фона. Для императивного вызова с темой используй `useFeedback().modal`. */
const meta = {
  title: "Компоненты/Обратная связь/Modal",
  component: Modal,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: function ModalExample() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>Параметры экспорта</Button>
        <Modal
          title="Экспорт проекта"
          open={open}
          onCancel={() => setOpen(false)}
          onOk={() => setOpen(false)}
          okText="Экспортировать"
          cancelText="Отмена"
        >
          <p>В CSV войдут все видимые задачи и их сроки.</p>
        </Modal>
      </>
    );
  },
};
