import { useState } from "react";
import { Spin, Button, Card } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Индикатор ожидания с подписью, задержкой появления и полноэкранным режимом. */
const meta = {
  title: "Компоненты/Обратная связь/Spin",
  component: Spin,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: function SpinExample() {
    const [spinning, setSpinning] = useState(true);

    return (
      <div className="story-stack catalog-control">
        <Spin spinning={spinning} description="Загружаем сводку">
          <Card title="Сводка проекта">18 активных задач</Card>
        </Spin>
        <div><Button variant="outline" onClick={() => setSpinning(!spinning)}>Переключить загрузку</Button></div>
      </div>
    );
  },
};
