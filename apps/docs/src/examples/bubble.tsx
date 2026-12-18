import { Bubble, BubbleContent, BubbleGroup } from "@ebobo/ui";

export default function Example() {
  return (
    <BubbleGroup className="max-w-sm">
      <Bubble align="end">
        <BubbleContent>Сколько заказов за неделю?</BubbleContent>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>36 заказов, 28 выполнены.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  );
}
