import { TextField } from "@pushkar/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/TextField",
  component: TextField,
  args: {
    label: "Название проекта",
    placeholder: "Например, Атлас",
    description: "Название видно участникам проекта",
  },
  decorators: [(Story) => <div className="story-form"><Story /></div>],
  parameters: {
    docs: { description: { component: "Однострочное поле. `onValueChange` получает строку. Подсказка и ошибка связаны с полем для скринридера." } },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "С подписью и подсказкой" };

export const Error: Story = {
  name: "Ошибка",
  args: { defaultValue: "", required: true, error: "Введите название проекта" },
};

export const ReadOnly: Story = {
  name: "Только чтение",
  args: { defaultValue: "Атлас", readOnly: true },
};
