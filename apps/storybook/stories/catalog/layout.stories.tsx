import { Layout, NavigationMenu } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Каркас приложения с `Header`, `Sider`, `Content` и `Footer`. */
const meta = {
  title: "Компоненты/Компоновка/Layout",
  component: Layout,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Layout className="catalog-reading">
      <Layout.Header className="catalog-shell-header">Рабочее пространство</Layout.Header>
      <Layout>
        <Layout.Sider theme="light" width={142}>
          <NavigationMenu
            mode="inline"
            defaultSelectedKeys={["projects"]}
            items={[{ key: "projects", label: "Проекты" }, { key: "people", label: "Команда" }]}
          />
        </Layout.Sider>
        <Layout.Content className="catalog-tile">
          <strong>Проекты</strong>
          <p>Здесь появятся доски команды.</p>
        </Layout.Content>
      </Layout>
    </Layout>
  ),
};
