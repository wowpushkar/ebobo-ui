import { DirectoryTree, Tree, type TreeNode } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const nodes: TreeNode[] = [
  { key: "design", title: "Дизайн", children: [
    { key: "tokens", title: "Токены" },
    { key: "components", title: "Компоненты" },
  ] },
  { key: "research", title: "Исследования", children: [
    { key: "interviews", title: "Интервью" },
    { key: "reports", title: "Отчёты" },
  ] },
];

const meta = {
  title: "Компоненты/Tree",
  component: Tree,
  args: { nodes, defaultExpandedKeys: ["design"], defaultSelectedKeys: ["tokens"] },
  decorators: [(Story) => <div className="story-form"><Story /></div>],
  parameters: {
    docs: { description: { component: "Иерархический список со стабильными ключами. Раскрытие, выбор и флажки можно управлять независимо." } },
  },
} satisfies Meta<typeof Tree>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "С выбранным узлом" };

export const Checkable: Story = {
  name: "С флажками",
  args: { checkable: true, selectable: false, defaultCheckedKeys: ["components"] },
};

export const Directory: Story = {
  name: "Каталог файлов",
  render: () => <DirectoryTree treeData={nodes} defaultExpandedKeys={["design"]} multiple />,
};
