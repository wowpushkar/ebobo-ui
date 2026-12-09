import { useState } from "react";
import { Drawer, Button, Input } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Боковая панель с заголовком и действиями. Поддерживает направление, вложенность и изменение размера. */
const meta = {
  title: "Компоненты/Обратная связь/Drawer",
  component: Drawer,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: function DrawerExample() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>Настройки проекта</Button>
        <Drawer
          title="Настройки проекта"
          open={open}
          onClose={() => setOpen(false)}
          footer={<Button onClick={() => setOpen(false)}>Сохранить</Button>}
        >
          <label>Название <Input defaultValue="Атлас" /></label>
        </Drawer>
      </>
    );
  },
};
