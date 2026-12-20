import { useState } from "react";
import { Label, Slider, Switch } from "@ebobo/ui";

const formats = ["640 × 360", "1280 × 720", "1920 × 1080", "2560 × 1440", "3840 × 2160"];

export default function Example() {
  const [auto, setAuto] = useState(false);
  const [quality, setQuality] = useState([2]);

  return (
    <div className="grid w-full max-w-sm gap-6">
      <div className="flex items-center justify-between gap-2">
        <output className="text-sm font-medium tabular-nums">
          {auto ? "Автовыбор" : formats[quality[0]]}
        </output>
        <Label>Авто <Switch size="sm" checked={auto} onCheckedChange={setAuto} /></Label>
      </div>
      <Slider aria-label="Качество видео" disabled={auto} value={quality}
        onValueChange={setQuality} max={4} step={null} included={false}
        marks={{ 0: "360p", 1: "720p", 2: "1080p", 3: "1440p", 4: "4K" }} />
    </div>
  );
}
