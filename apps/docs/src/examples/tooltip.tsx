import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@ebobo/ui";
import { Download } from "@ebobo/ui/icons";

export default function Example() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Скачать отчёт">
          <Download />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Скачать отчёт в CSV</TooltipContent>
    </Tooltip>
  );
}
