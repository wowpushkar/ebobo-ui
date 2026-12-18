import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@ebobo/ui";
import { Inbox } from "@ebobo/ui/icons";

export default function Example() {
  return (
    <Empty className="max-w-md border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Inbox />
        </EmptyMedia>
        <EmptyTitle>Заказы не найдены</EmptyTitle>
        <EmptyDescription>Попробуй изменить фильтры.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline">Сбросить фильтры</Button>
      </EmptyContent>
    </Empty>
  );
}
