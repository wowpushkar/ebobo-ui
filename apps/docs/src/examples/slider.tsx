import { useState } from "react";
import { Slider } from "@ebobo/ui";

export default function Example() {
  const [radius, setRadius] = useState([12]);
  const [discount, setDiscount] = useState([15, 60]);

  return (
    <div className="grid w-full max-w-sm gap-9">
      <div className="grid gap-5">
        <div className="flex items-center justify-between text-sm font-medium">
          Радиус карточек
          <output className="rounded-md bg-muted px-2 py-1 text-xs tabular-nums">{radius[0]} px</output>
        </div>
        <Slider
          aria-label="Радиус карточек"
          value={radius}
          onValueChange={setRadius}
          max={24}
          step={2}
          marks={{ 0: 0, 6: 6, 12: 12, 18: 18, 24: 24 }}
          dots
        />
      </div>
      <div className="grid gap-5">
        <div className="flex items-center justify-between text-sm font-medium">
          Диапазон скидок
          <output className="rounded-md bg-muted px-2 py-1 text-xs tabular-nums">
            {discount[0]}–{discount[1]}%
          </output>
        </div>
        <Slider
          aria-label="Скидка"
          value={discount}
          onValueChange={setDiscount}
          step={null}
          marks={{
            0: "0%", 15: "15%", 35: "35%", 60: "60%",
            100: { label: "100%", style: { fontWeight: 600 } },
          }}
        />
      </div>
    </div>
  );
}
