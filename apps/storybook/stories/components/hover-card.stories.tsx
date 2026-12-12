import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/HoverCard",
  id: "компоненты-всплывающие-элементы-hovercard",
  component: HoverCard,
  parameters: { docs: { description: { component: "Краткий предпросмотр рядом со ссылкой. Полный контекст доступен после перехода.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ebobo/ui";


export function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild><a href="#customer" className="underline underline-offset-4">Алекс Ким</a></HoverCardTrigger>
      <HoverCardContent className="grid gap-1">
        <strong className="text-sm">Алекс Ким</strong><span className="text-sm text-muted-foreground">Менеджер операций</span>
      </HoverCardContent>
    </HoverCard>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild><a href="#customer" className="underline underline-offset-4">Алекс Ким</a></HoverCardTrigger>
      <HoverCardContent className="grid gap-1">
        <strong className="text-sm">Алекс Ким</strong><span className="text-sm text-muted-foreground">Менеджер операций</span>
      </HoverCardContent>
    </HoverCard>
  ),
};
