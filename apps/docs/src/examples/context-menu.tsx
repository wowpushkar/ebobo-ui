import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@ebobo/ui";

export default function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="block w-fit rounded-lg border border-dashed p-6 text-sm"
      >
        Открой контекстное меню
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Скопировать номер</ContextMenuItem>
        <ContextMenuItem>Открыть карточку</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
