import { useState } from "react";
import { Button, Slider } from "@ebobo/ui";
import { RotateCcw } from "@ebobo/ui/icons";

const bands = ["63 Гц", "250 Гц", "1 кГц", "4 кГц", "16 кГц"];

export default function Example() {
  const [levels, setLevels] = useState([4, 2, -3, 5, 1]);

  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="flex items-center justify-between text-sm font-medium">
        Эквалайзер
        <Button size="sm" variant="ghost" onClick={() => setLevels(bands.map(() => 0))}>
          <RotateCcw /> Сбросить
        </Button>
      </div>
      <div className="grid grid-cols-5 text-xs tabular-nums">
        {bands.map((band, i) => (
          <div className="grid justify-items-center gap-3" key={band}>
            <output>{levels[i] > 0 ? "+" : ""}{levels[i]} дБ</output>
            <Slider aria-label={"Усиление " + band} orientation="vertical"
              min={-12} max={12} marks={{ 0: null }} value={[levels[i]]}
              onValueChange={([v]) => setLevels(old => old.map((level, j) => i === j ? v : level))} />
            <span className="whitespace-nowrap text-muted-foreground">{band}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
