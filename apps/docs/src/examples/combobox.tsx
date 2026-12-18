import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@ebobo/ui";

export default function Example() {
  return (
    <div className="max-w-xs">
      <Combobox items={["Интернет-магазин", "Розница", "Партнёры"]}>
        <ComboboxInput aria-label="Канал продаж" placeholder="Выбери канал" showClear />
        <ComboboxContent>
          <ComboboxEmpty>Канал не найден</ComboboxEmpty>
          <ComboboxList>
            {(channel: string) => (
              <ComboboxItem key={channel} value={channel}>
                {channel}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
