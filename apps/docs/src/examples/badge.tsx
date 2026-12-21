import { Badge } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge variant="soft" color="gray">Черновик</Badge>
      <Badge variant="soft" color="blue">В работе</Badge>
      <Badge variant="soft" color="yellow">На проверке</Badge>
      <Badge variant="soft" color="green">Готово</Badge>
      <Badge variant="soft" color="red">Отменено</Badge>
    </div>
  );
}
