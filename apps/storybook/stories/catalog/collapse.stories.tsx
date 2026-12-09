import { Collapse } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Раскрывающиеся секции. В режиме `accordion` открывается одна секция за раз. */
const meta = {
  title: "Компоненты/Отображение данных/Collapse",
  component: Collapse,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Collapse
      className="catalog-reading"
      accordion
      defaultActiveKey={["visibility"]}
      items={[
        { key: "visibility", label: "Кто видит проект", children: "Участники команды и приглашённые гости." },
        { key: "notifications", label: "Уведомления", children: "Команда получит письмо после публикации." },
      ]}
    />
  ),
};
