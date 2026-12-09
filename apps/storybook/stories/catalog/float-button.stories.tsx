import { EditOutlined, FloatButton, PlusOutlined, QuestionCircleOutlined } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Плавающее действие. Группу действий можно раскрывать, а `FloatButton.BackTop` прокручивает наверх. */
const meta = {
  title: "Компоненты/Навигация/FloatButton",
  component: FloatButton,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="catalog-float-frame catalog-tile">
      <p>Рабочее пространство</p>
      <FloatButton.Group trigger="click" icon={<PlusOutlined />} tooltip="Быстрые действия" aria-label="Быстрые действия" className="catalog-float-button">
        <FloatButton icon={<QuestionCircleOutlined />} tooltip="Справка" aria-label="Справка" />
        <FloatButton icon={<EditOutlined />} tooltip="Создать запись" aria-label="Создать запись" />
      </FloatButton.Group>
    </div>
  ),
};
