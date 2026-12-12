import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/ResizablePanelGroup",
  id: "компоненты-компоновка-resizablepanelgroup",
  component: ResizablePanelGroup,
  parameters: { docs: { description: { component: "Панели с изменяемым размером. ResizableHandle поддерживает мышь и клавиатуру.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@ebobo/ui";


export function Example() {
  return (
    <ResizablePanelGroup orientation="horizontal" className="max-w-lg rounded-lg border">
      <ResizablePanel defaultSize="40%" minSize="20%"><div className="grid h-32 place-items-center text-sm">Фильтры</div></ResizablePanel>
      <ResizableHandle withHandle aria-label="Изменить ширину панелей" />
      <ResizablePanel minSize="30%"><div className="grid h-32 place-items-center text-sm">Результаты</div></ResizablePanel>
    </ResizablePanelGroup>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <ResizablePanelGroup orientation="horizontal" className="max-w-lg rounded-lg border">
      <ResizablePanel defaultSize="40%" minSize="20%"><div className="grid h-32 place-items-center text-sm">Фильтры</div></ResizablePanel>
      <ResizableHandle withHandle aria-label="Изменить ширину панелей" />
      <ResizablePanel minSize="30%"><div className="grid h-32 place-items-center text-sm">Результаты</div></ResizablePanel>
    </ResizablePanelGroup>
  ),
};
