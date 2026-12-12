import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@ebobo/ui";
import { Download } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Tooltip",
  id: "компоненты-всплывающие-элементы-tooltip",
  component: Tooltip,
  parameters: { docs: { description: { component: "Короткая подсказка при наведении или фокусе. EboboProvider включает общий TooltipProvider.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@ebobo/ui";
import { Download } from "lucide-react";

export function Example() {
  return (
    <Tooltip>
      <TooltipTrigger asChild><Button variant="outline" size="icon" aria-label="Скачать отчёт"><Download /></Button></TooltipTrigger>
      <TooltipContent>Скачать отчёт в CSV</TooltipContent>
    </Tooltip>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild><Button variant="outline" size="icon" aria-label="Скачать отчёт"><Download /></Button></TooltipTrigger>
      <TooltipContent>Скачать отчёт в CSV</TooltipContent>
    </Tooltip>
  ),
};
