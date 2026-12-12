import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Breadcrumb",
  id: "компоненты-навигация-breadcrumb",
  component: Breadcrumb,
  parameters: { docs: { description: { component: "Показывает путь к текущему разделу. Ссылка ведёт выше, BreadcrumbPage обозначает текущую страницу.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@ebobo/ui";


export function Example() {
  return (
    <Breadcrumb>
      <BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#workspace">Меридиан</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Заказы</BreadcrumbPage></BreadcrumbItem></BreadcrumbList>
    </Breadcrumb>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Breadcrumb>
      <BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#workspace">Меридиан</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Заказы</BreadcrumbPage></BreadcrumbItem></BreadcrumbList>
    </Breadcrumb>
  ),
};
