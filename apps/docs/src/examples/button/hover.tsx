import { Button, EboboProvider, useEboboTheme } from "@ebobo/ui";

export default function Example() {
  const mode = useEboboTheme();
  return (
    <EboboProvider scoped theme={{ name: "blue-pidorok", mode }}>
      <div className="flex flex-wrap justify-center gap-3">
        <Button hover="lighten">Осветление</Button>
        <Button hover="darken">Затемнение</Button>
      </div>
    </EboboProvider>
  );
}
