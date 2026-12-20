import { useState } from "react";
import { Button, InputGroup, InputGroupAddon, InputGroupInput, Slider } from "@ebobo/ui";
import { Minus, Plus } from "@ebobo/ui/icons";

export default function Example() {
  const [zoom, setZoom] = useState(100);
  const [draft, setDraft] = useState<string | null>(null);

  function apply(next: number) {
    setZoom(Math.max(25, Math.min(200, Math.round(next))));
    setDraft(null);
  }

  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium">Масштаб</span>
        <div className="flex items-center gap-1">
          <Button size="icon-sm" variant="ghost" aria-label="Уменьшить масштаб"
            disabled={zoom === 25} onClick={() => apply(zoom - 5)}><Minus /></Button>
          <InputGroup className="h-8 w-24">
            <InputGroupInput type="number" aria-label="Масштаб в процентах" min={25} max={200}
              className="text-right tabular-nums" value={draft ?? zoom}
              onChange={event => {
                setDraft(event.target.value);
                if (event.target.validity.valid && event.target.value) setZoom(event.target.valueAsNumber);
              }}
              onBlur={() => apply(draft ? Number(draft) : zoom)}
              onKeyDown={event => { if (event.key === "Enter") event.currentTarget.blur(); }}
            />
            <InputGroupAddon align="inline-end">%</InputGroupAddon>
          </InputGroup>
          <Button size="icon-sm" variant="ghost" aria-label="Увеличить масштаб"
            disabled={zoom === 200} onClick={() => apply(zoom + 5)}><Plus /></Button>
        </div>
      </div>
      <Slider aria-label="Масштаб" min={25} max={200} value={[zoom]}
        onValueChange={([next]) => apply(next)} marks={{ 25: "25%", 100: "100%", 200: "200%" }} />
    </div>
  );
}
