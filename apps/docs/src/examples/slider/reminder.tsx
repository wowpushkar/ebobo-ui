import { useState } from "react";
import { Slider } from "@ebobo/ui";
import { Bell } from "@ebobo/ui/icons";

export default function Example() {
  const [minutes, setMinutes] = useState([15]);
  const time = 14 * 60 - minutes[0];

  return (
    <div className="grid w-full max-w-sm gap-6">
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="flex items-center gap-2 font-medium"><Bell size={16} /> Напоминание</span>
        <output className="rounded-md bg-muted px-2 py-1 text-xs tabular-nums">
          {Math.floor(time / 60)}:{String(time % 60).padStart(2, "0")}
        </output>
      </div>
      <Slider aria-label="Минут до встречи" inverted max={60} step={5} dots
        value={minutes} onValueChange={setMinutes}
        marks={{ 0: "Старт", 15: "−15", 30: "−30", 45: "−45", 60: "−60" }} />
    </div>
  );
}
