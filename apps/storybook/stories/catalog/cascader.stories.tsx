import { Cascader } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Каскадный выбор пути во вложенных данных. Поддерживает поиск, мультивыбор и ленивую загрузку. */
const meta = {
  title: "Компоненты/Ввод данных/Cascader",
  component: Cascader,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Cascader
      aria-label="Подразделение"
      className="catalog-control"
      placeholder="Выбери подразделение"
      options={[
        { label: "Продукт", value: "product", children: [
          { label: "Дизайн", value: "design" },
          { label: "Аналитика", value: "analytics" },
        ] },
        { label: "Разработка", value: "engineering", children: [
          { label: "Веб", value: "web" },
          { label: "Мобильные приложения", value: "mobile" },
        ] },
      ]}
    />
  ),
};
