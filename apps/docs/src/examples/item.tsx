import {
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@ebobo/ui";

export default function Example() {
  return (
    <ItemGroup className="max-w-md">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Ежемесячный отчёт</ItemTitle>
          <ItemDescription>Отдел операций</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline" asChild>
            <a href={import.meta.env.BASE_URL + "meridian.html#report"}>Открыть</a>
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  );
}
