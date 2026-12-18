import { useState } from "react";
import { Calendar } from "@ebobo/ui";

type DateRange = { from: Date | undefined; to?: Date };

export default function Example() {
  const [range, setRange] = useState<DateRange | undefined>();
  return (
    <Calendar
      mode="range"
      selected={range}
      onSelect={setRange}
      className="rounded-lg border"
    />
  );
}
