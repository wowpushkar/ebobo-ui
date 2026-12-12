import { AspectRatio } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/AspectRatio",
  id: "компоненты-компоновка-aspectratio",
  component: AspectRatio,
  parameters: { docs: { description: { component: "Резервирует заданные пропорции для изображения, видео или другого содержимого.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { AspectRatio } from "@ebobo/ui";


export function Example() {
  return (
    <div className="w-56">
      <AspectRatio ratio={16 / 9}><div className="grid size-full place-items-center rounded-lg border bg-muted text-sm">16:9</div></AspectRatio>
    </div>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="w-56">
      <AspectRatio ratio={16 / 9}><div className="grid size-full place-items-center rounded-lg border bg-muted text-sm">16:9</div></AspectRatio>
    </div>
  ),
};
