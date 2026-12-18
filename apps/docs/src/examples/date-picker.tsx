import { useState } from "react";
import { CalendarDays } from "@ebobo/ui/icons";
import { Button, Calendar, Popover, PopoverContent, PopoverTrigger } from "@ebobo/ui";

const dateLabel = new Intl.DateTimeFormat("ru-RU", { dateStyle: "long" });

export default function Example() {
  const [date, setDate] = useState<Date>();
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">
          <CalendarDays />
          {date ? dateLabel.format(date) : "Выбрать дату"}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          defaultMonth={date}
          onSelect={(value) => {
            setDate(value);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
