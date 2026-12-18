import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@ebobo/ui";

export default function Example() {
  return (
    <ResizablePanelGroup orientation="horizontal" className="max-w-lg rounded-lg border">
      <ResizablePanel defaultSize="40%" minSize="20%">
        <div className="grid h-32 place-items-center text-sm">Фильтры</div>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Изменить ширину панелей" />
      <ResizablePanel minSize="30%">
        <div className="grid h-32 place-items-center text-sm">Результаты</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
