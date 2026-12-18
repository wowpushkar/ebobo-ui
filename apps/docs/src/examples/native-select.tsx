import { NativeSelect, NativeSelectOption } from "@ebobo/ui";

export default function Example() {
  return (
    <NativeSelect aria-label="Канал заказов" defaultValue="store">
      <NativeSelectOption value="store">Интернет-магазин</NativeSelectOption>
      <NativeSelectOption value="retail">Розница</NativeSelectOption>
    </NativeSelect>
  );
}
