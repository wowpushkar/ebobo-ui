import { Bubble, BubbleContent, BubbleGroup } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Bubble",
  component: Bubble,
  parameters: { docs: {
    description: { component: "Пузырь сообщения. Свойство align определяет сторону, variant задаёт оформление." },
    story: { height: "250px" },
  } },
} satisfies Meta;
export default meta;

export const Example: StoryObj = {
  name: "Пример",
  render: () => (
    <BubbleGroup className="max-w-sm">
      <Bubble align="end"><BubbleContent>Сколько заказов за неделю?</BubbleContent></Bubble>
      <Bubble variant="secondary"><BubbleContent>36 заказов, 28 выполнены.</BubbleContent></Bubble>
    </BubbleGroup>
  ),
};
