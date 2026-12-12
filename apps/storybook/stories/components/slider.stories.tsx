import { Slider } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Slider",
  id: "компоненты-формы-slider",
  component: Slider,
  parameters: { docs: { description: { component: "Меняет числовое значение в диапазоне min–max с шагом step. Передай доступное имя.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Slider } from "@ebobo/ui";


export function Example() {
  return (
    <Slider className="w-full max-w-xs" aria-label="Радиус карточек" defaultValue={[12]} max={24} step={2} />
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Slider className="w-full max-w-xs" aria-label="Радиус карточек" defaultValue={[12]} max={24} step={2} />
  ),
};
