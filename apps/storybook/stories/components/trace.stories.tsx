import { Trace, TraceCollapsible, TraceCollapsibleContent, TraceCollapsibleTrigger, TraceDescription, TraceIcon, TraceLine, TraceTitle } from "@ebobo/ui";
import { Check, Sheet } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Trace",
  component: Trace,
  parameters: { docs: {
    description: { component: "Визуальный журнал этапов операции. Этап может показывать ожидание, выполнение или ошибку. Для деталей используй раскрывающуюся строку." },
    story: { height: "250px" },
  } },
} satisfies Meta;
export default meta;

export const Example: StoryObj = {
  name: "Пример",
  render: () => (
    <Trace className="max-w-sm">
      <TraceLine><TraceIcon><Check /></TraceIcon><TraceTitle>Загружены заказы</TraceTitle><TraceDescription>84 мс</TraceDescription></TraceLine>
      <TraceCollapsible>
        <TraceCollapsibleTrigger><TraceLine><TraceIcon><Sheet /></TraceIcon><TraceTitle>Сформирован отчёт</TraceTitle></TraceLine></TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="text-sm">135 строк · CSV</TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceLine status="running"><TraceTitle>Выгружается файл</TraceTitle></TraceLine>
    </Trace>
  ),
};
