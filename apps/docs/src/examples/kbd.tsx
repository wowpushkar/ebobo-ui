import { Kbd, KbdGroup } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="flex items-center gap-2 text-sm">
      Быстрый поиск{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </div>
  );
}
