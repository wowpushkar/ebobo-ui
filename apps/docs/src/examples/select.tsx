import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ebobo/ui";

export default function Example() {
  return (
    <Select defaultValue="week">
      <SelectTrigger aria-label="Период" className="w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">Неделя</SelectItem>
        <SelectItem value="month">Месяц</SelectItem>
        <SelectItem value="quarter">Квартал</SelectItem>
      </SelectContent>
    </Select>
  );
}
