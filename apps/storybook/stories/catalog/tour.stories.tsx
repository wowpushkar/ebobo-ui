import { useRef, useState } from "react";
import { Tour, Button } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Пошаговое знакомство с интерфейсом. Шаги привязываются к элементам через `target`. */
const meta = {
  title: "Компоненты/Отображение данных/Tour",
  component: Tour,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: function TourExample() {
    const create = useRef<HTMLDivElement>(null);
    const filters = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);

    return (
      <div className="story-stack">
        <div className="story-row">
          <div ref={create}><Button>Новый проект</Button></div>
          <div ref={filters}><Button variant="outline">Фильтры</Button></div>
        </div>
        <div><Button variant="ghost" onClick={() => setOpen(true)}>Начать экскурсию</Button></div>
        <Tour
          open={open}
          onClose={() => setOpen(false)}
          steps={[
            { title: "Новый проект", description: "Создай рабочее пространство команды.", target: () => create.current! },
            { title: "Фильтры", description: "Оставь на экране только нужные проекты.", target: () => filters.current! },
          ]}
        />
      </div>
    );
  },
};
