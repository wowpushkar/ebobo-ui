import { Switch } from "@pushkar/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta = {
  title: "Компоненты/Switch",
  component: Switch,
  args: { label: "Уведомления о проекте" },
  parameters: {
    docs: { description: { component: "Переключает настройку сразу после действия. `onCheckedChange` получает boolean." } },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Обычный", args: { defaultChecked: true } };

export const Controlled: Story = {
  name: "Управляемый",
  render: function ControlledStory(args) {
    const [checked, setChecked] = useState(false);
    return (
      <div className="story-stack">
        <Switch {...args} checked={checked} onCheckedChange={setChecked} />
        <span className="story-result" role="status">{checked ? "Уведомления включены" : "Уведомления выключены"}</span>
      </div>
    );
  },
};

export const Disabled: Story = { name: "Недоступный", args: { disabled: true } };
