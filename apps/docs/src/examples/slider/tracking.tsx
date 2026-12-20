import { useState } from "react";
import { Slider } from "@ebobo/ui";

export default function Example() {
  const [spacing, setSpacing] = useState([0.04]);
  const value = spacing[0].toFixed(2).replace(".", ",") + " em";

  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="font-medium">Трекинг</span>
        <output className="text-muted-foreground tabular-nums">{value}</output>
      </div>
      <div className="rounded-xl bg-muted py-5 text-center text-3xl font-semibold"
        style={{ letterSpacing: spacing[0] + "em" }}>
        Меридиан
      </div>
      <Slider aria-label="Межбуквенный интервал" aria-valuetext={value}
        min={-0.1} max={0.2} step={0.01} dots value={spacing} onValueChange={setSpacing}
        marks={{ [-0.1]: "−0,1", 0: "0", 0.1: "+0,1", 0.2: "+0,2" }} />
    </div>
  );
}
