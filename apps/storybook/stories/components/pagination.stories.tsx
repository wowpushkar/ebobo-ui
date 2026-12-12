import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Pagination",
  id: "компоненты-навигация-pagination",
  component: Pagination,
  parameters: { docs: { description: { component: "Навигация по страницам выдачи. aria-current обозначает активную страницу.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@ebobo/ui";


export function Example() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious href="#page-1" text="Назад" /></PaginationItem>
        <PaginationItem><PaginationLink href="#page-1">1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink href="#page-2" isActive>2</PaginationLink></PaginationItem>
        <PaginationItem><PaginationNext href="#page-3" text="Вперёд" /></PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious href="#page-1" text="Назад" /></PaginationItem>
        <PaginationItem><PaginationLink href="#page-1">1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink href="#page-2" isActive>2</PaginationLink></PaginationItem>
        <PaginationItem><PaginationNext href="#page-3" text="Вперёд" /></PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
};
