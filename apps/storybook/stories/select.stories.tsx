import { Select, type SelectOption } from "@pushkar/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const options: SelectOption[] = [
  { value: "design", label: "Дизайн" },
  { value: "development", label: "Разработка" },
  { value: "research", label: "Исследования" },
  { value: "archived", label: "Архив", disabled: true },
];

const meta: Meta<typeof Select<string>> = {
  title: "Компоненты/Select",
  component: Select,
  args: {
    options,
    defaultValue: "design",
    "aria-label": "Команда",
    placeholder: "Выбери команду",
    allowClear: true,
  },
  decorators: [(Story) => <div className="story-form"><Story /></div>],
  parameters: {
    docs: { description: { component: "Выбирает существующий вариант. В режиме `mode=\"multiple\"` укажи тип значения `Select<string[]>`." } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Один вариант" };

export const Searchable: Story = {
  name: "Поиск по названиям",
  args: { showSearch: { optionFilterProp: "label" } },
};

export const Multiple: Story = {
  name: "Несколько вариантов",
  render: () => (
    <Select<string | string[]>
      aria-label="Команды"
      mode="multiple"
      options={options}
      defaultValue={["design", "research"]}
      allowClear
    />
  ),
};
