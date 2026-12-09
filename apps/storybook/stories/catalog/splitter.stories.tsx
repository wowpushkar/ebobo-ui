import { Splitter } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Панели с перетаскиваемой границей. `min`, `max` и `collapsible` задаются на `Splitter.Panel`. */
const meta = {
  title: "Компоненты/Компоновка/Splitter",
  component: Splitter,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Splitter className="catalog-reading" style={{ height: 180 }}>
      <Splitter.Panel defaultSize="35%" min="25%" max="55%" collapsible>
        <div className="catalog-tile">Список задач</div>
      </Splitter.Panel>
      <Splitter.Panel>
        <div className="catalog-tile">Детали задачи</div>
      </Splitter.Panel>
    </Splitter>
  ),
};
