import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Accordion",
  id: "компоненты-компоновка-accordion",
  component: Accordion,
  parameters: { docs: { description: { component: "Набор раскрывающихся секций. type определяет, сколько секций могут быть открыты одновременно.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ebobo/ui";


export function Example() {
  return (
    <Accordion type="single" collapsible defaultValue="summary" className="max-w-sm">
      <AccordionItem value="summary"><AccordionTrigger>Отчёт по продажам</AccordionTrigger><AccordionContent>Выручка и количество заказов.</AccordionContent></AccordionItem>
      <AccordionItem value="export"><AccordionTrigger>Экспорт</AccordionTrigger><AccordionContent>Поддерживаются CSV и JSON.</AccordionContent></AccordionItem>
    </Accordion>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj = {
  name: "Пример",
  render: () => (
    <Accordion type="single" collapsible defaultValue="summary" className="max-w-sm">
      <AccordionItem value="summary"><AccordionTrigger>Отчёт по продажам</AccordionTrigger><AccordionContent>Выручка и количество заказов.</AccordionContent></AccordionItem>
      <AccordionItem value="export"><AccordionTrigger>Экспорт</AccordionTrigger><AccordionContent>Поддерживаются CSV и JSON.</AccordionContent></AccordionItem>
    </Accordion>
  ),
};
