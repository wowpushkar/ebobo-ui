import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Combobox",
  id: "компоненты-формы-combobox",
  component: Combobox,
  parameters: { docs: { description: { component: "Поиск и выбор варианта. Передай items в корень и отрисуй найденные варианты через ComboboxList.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@ebobo/ui";


export function Example() {
  return (
    <div className="max-w-xs">
      <Combobox items={["Интернет-магазин", "Розница", "Партнёры"]}>
        <ComboboxInput aria-label="Канал продаж" placeholder="Выбери канал" showClear />
        <ComboboxContent>
          <ComboboxEmpty>Канал не найден</ComboboxEmpty>
          <ComboboxList>{(channel: string) => <ComboboxItem key={channel} value={channel}>{channel}</ComboboxItem>}</ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="max-w-xs">
      <Combobox items={["Интернет-магазин", "Розница", "Партнёры"]}>
        <ComboboxInput aria-label="Канал продаж" placeholder="Выбери канал" showClear />
        <ComboboxContent>
          <ComboboxEmpty>Канал не найден</ComboboxEmpty>
          <ComboboxList>{(channel: string) => <ComboboxItem key={channel} value={channel}>{channel}</ComboboxItem>}</ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  ),
};
