import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ebobo/ui";

export default function Example() {
  return (
    <Accordion type="single" collapsible defaultValue="summary" className="max-w-sm">
      <AccordionItem value="summary">
        <AccordionTrigger>Отчёт по продажам</AccordionTrigger>
        <AccordionContent>Выручка и количество заказов.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="export">
        <AccordionTrigger>Экспорт</AccordionTrigger>
        <AccordionContent>Поддерживаются CSV и JSON.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
