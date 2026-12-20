import { useState } from "react";
import { Slider } from "@ebobo/ui";

const bars = [
  5, 9, 14, 10, 18, 24, 21, 32, 29, 42, 37, 44, 58, 52, 48, 64, 56, 49, 61, 43,
  36, 45, 37, 30, 26, 34, 39, 47, 42, 34, 29, 22, 27, 21, 18, 11, 14, 9, 13, 6,
];

export default function Example() {
  const [price, setPrice] = useState([8000, 27000]);
  const [low, high] = price;

  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-medium">
        Цена
        <output className="tabular-nums">
          {low.toLocaleString("ru-RU")} – {high.toLocaleString("ru-RU")} ₽
        </output>
      </div>
      <div aria-hidden="true" className="mx-2 flex items-end gap-px">
        {bars.map((height, i) => (
          <span key={i} style={{ height }} className={"flex-1 rounded-t-sm " +
            (i * 1000 >= low && i * 1000 < high ? "bg-primary" : "bg-muted")} />
        ))}
      </div>
      <Slider aria-label="Цена в рублях" max={40000} step={1000} minStepsBetweenThumbs={5}
        preserveThumbOrder value={price} onValueChange={setPrice}
        marks={{ 0: 0, 20000: "20 тыс.", 40000: "40 тыс." }} />
    </div>
  );
}
