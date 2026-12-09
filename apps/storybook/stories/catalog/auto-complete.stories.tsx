import { AutoComplete } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Редактируемое поле со списком подсказок. Можно ввести значение за пределами списка. */
const meta = {
  title: "Компоненты/Ввод данных/AutoComplete",
  component: AutoComplete,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <AutoComplete
      aria-label="Код проекта"
      className="catalog-control"
      placeholder="Введите код проекта"
      options={[{ value: "ATLAS-42" }, { value: "NORD-24" }, { value: "VEGA-12" }]}
      filterOption={(value, option) => option?.value.toLowerCase().includes(value.toLowerCase()) ?? false}
    />
  ),
};
