import { Combobox } from "@pushkar/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta = {
  title: "Компоненты/Combobox",
  component: Combobox,
  args: {
    "aria-label": "Поиск проекта",
    placeholder: "Начни вводить название",
    options: [{ value: "Атлас" }, { value: "Альфа" }, { value: "Модуль" }],
    allowClear: true,
  },
  decorators: [(Story) => <div className="story-form"><Story /></div>],
  parameters: {
    docs: { description: { component: "Свободный текст с подсказками. Можно выбрать предложение или продолжить ввод своего значения." } },
  },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Поле с подсказками" };

export const Controlled: Story = {
  name: "Управляемое значение",
  render: function ControlledStory(args) {
    const [value, setValue] = useState("");
    return (
      <div className="story-stack">
        <Combobox {...args} value={value} onValueChange={setValue} />
        <span className="story-result" role="status">{value ? "Поиск: " + value : "Введи название проекта"}</span>
      </div>
    );
  },
};
