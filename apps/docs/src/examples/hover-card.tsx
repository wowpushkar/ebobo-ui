import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ebobo/ui";

export default function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <a href={import.meta.env.BASE_URL + "meridian.html#activity"} className="underline underline-offset-4">
          Алекс Ким
        </a>
      </HoverCardTrigger>
      <HoverCardContent className="grid gap-1">
        <strong className="text-sm">Алекс Ким</strong>
        <span className="text-sm text-muted-foreground">Менеджер операций</span>
      </HoverCardContent>
    </HoverCard>
  );
}
