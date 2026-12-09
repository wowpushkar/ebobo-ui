import { Tooltip, Button } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Короткая подсказка без интерактивного содержимого. Открывается при наведении или фокусе. */
const meta = {
  title: "Компоненты/Отображение данных/Tooltip",
  component: Tooltip,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Tooltip title="Учитываются только активные задачи" trigger={["hover", "focus"]}>
      <Button variant="outline">Как считается показатель?</Button>
    </Tooltip>
  ),
};
