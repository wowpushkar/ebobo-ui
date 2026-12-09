import { Checkbox, CheckboxGroup } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta = {
  title: "Компоненты/Checkbox",
  component: Checkbox,
  args: { children: "Включить проект в подборку" },
  parameters: {
    docs: { description: { component: "Флажок для выбора. `indeterminate` показывает, что отмечена часть элементов группы." } },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Обычный" };

export const PartialSelection: Story = {
  name: "Частичный выбор",
  render: function PartialSelectionStory() {
    const [selected, setSelected] = useState([true, false]);
    const all = selected.every(Boolean);
    return (
      <div className="story-stack">
        <Checkbox checked={all} indeterminate={!all && selected.some(Boolean)} onCheckedChange={(checked) => setSelected([checked, checked])}>
          Все проекты
        </Checkbox>
        <div className="story-row">
          {["Атлас", "Модуль"].map((project, index) => (
            <Checkbox
              key={project}
              checked={selected[index]}
              onCheckedChange={(checked) => setSelected((previous) => previous.map((state, item) => item === index ? checked : state))}
            >
              {project}
            </Checkbox>
          ))}
        </div>
      </div>
    );
  },
};

export const Disabled: Story = { name: "Недоступный", args: { checked: true, disabled: true } };

export const Group: Story = {
  name: "Группа",
  render: () => (
    <CheckboxGroup
      aria-label="Проекты"
      defaultValue={["atlas"]}
      options={[{ label: "Атлас", value: "atlas" }, { label: "Модуль", value: "module" }]}
    />
  ),
};
