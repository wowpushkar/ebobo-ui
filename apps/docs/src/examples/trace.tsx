import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@ebobo/ui";
import { Check, Sheet } from "@ebobo/ui/icons";

export default function Example() {
  return (
    <Trace className="max-w-sm">
      <TraceLine>
        <TraceIcon>
          <Check />
        </TraceIcon>
        <TraceTitle>Загружены заказы</TraceTitle>
        <TraceDescription>84 мс</TraceDescription>
      </TraceLine>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <Sheet />
            </TraceIcon>
            <TraceTitle>Сформирован отчёт</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="text-sm">135 строк · CSV</TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceLine status="running">
        <TraceTitle>Выгружается файл</TraceTitle>
      </TraceLine>
    </Trace>
  );
}
