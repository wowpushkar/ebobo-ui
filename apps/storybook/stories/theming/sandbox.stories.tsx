import { useState } from "react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, EboboProvider, Input, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ebobo/ui";
import type { Density, Theme } from "@ebobo/tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";

function ThemeSandbox() {
  const [theme, setTheme] = useState<Theme>("light");
  const [accent, setAccent] = useState("#4263eb");
  const [density, setDensity] = useState<Density>("comfortable");
  const [radius, setRadius] = useState("0.625rem");
  const [font, setFont] = useState("system");
  return (
    <EboboProvider theme={theme} accent={accent} density={density} radius={radius} fontFamily={font === "serif" ? 'Georgia, serif' : undefined}>
      <div className="grid max-w-2xl gap-3 sm:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Настройки</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            <div className="grid gap-1">
              <Label htmlFor="sandbox-theme">Тема</Label>
              <Select value={theme} onValueChange={(value) => setTheme(value as Theme)}>
                <SelectTrigger id="sandbox-theme" className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="light">Светлая</SelectItem><SelectItem value="dark">Тёмная</SelectItem><SelectItem value="system">Системная</SelectItem></SelectContent>
              </Select>
            </div>
            <div className="grid gap-1"><Label htmlFor="sandbox-accent">Акцент</Label><Input id="sandbox-accent" type="color" value={accent} onChange={(event) => setAccent(event.target.value)} /></div>
            <div className="grid gap-1">
              <Label htmlFor="sandbox-font">Шрифт</Label>
              <Select value={font} onValueChange={setFont}>
                <SelectTrigger id="sandbox-font" className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="system">Системный</SelectItem><SelectItem value="serif">С засечками</SelectItem></SelectContent>
              </Select>
            </div>
            <Button variant="outline" aria-pressed={density === "compact"} onClick={() => setDensity(density === "compact" ? "comfortable" : "compact")}>Компактная плотность</Button>
            <Button variant="outline" aria-pressed={radius === "1rem"} onClick={() => setRadius(radius === "1rem" ? "0.625rem" : "1rem")}>Увеличить скругление</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Предпросмотр <Badge>Новый</Badge></CardTitle></CardHeader>
          <CardContent className="grid gap-2">
            <Label htmlFor="sandbox-order">Название</Label><Input id="sandbox-order" defaultValue="Заказ 1024" />
            <Button>Сохранить</Button>
          </CardContent>
        </Card>
      </div>
    </EboboProvider>
  );
}

const meta = { title: "Темизация/Песочница", component: ThemeSandbox, tags: ["!autodocs"], parameters: { manageTheme: true } } satisfies Meta<typeof ThemeSandbox>;
export default meta;
export const Example: StoryObj<typeof meta> = { name: "Настроить тему" };
