import { Slider } from "@ebobo/ui";

export default function Example() {
  return (
    <Slider
      className="w-full max-w-xs"
      aria-label="Радиус карточек"
      defaultValue={[12]}
      max={24}
      step={2}
    />
  );
}
