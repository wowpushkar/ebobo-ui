import { Bubble, BubbleContent, MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/MessageScroller",
  component: MessageScroller,
  parameters: { docs: {
    description: { component: "Прокручиваемая история сообщений с кнопками начала и конца. Provider задаёт стартовую позицию и поведение при добавлении сообщений." },
    story: { height: "310px" },
  } },
} satisfies Meta;
export default meta;

export const Example: StoryObj = {
  name: "Пример",
  render: () => (
    <MessageScrollerProvider defaultScrollPosition="start">
      <MessageScroller className="h-56 max-w-sm rounded-lg border">
        <MessageScrollerViewport aria-label="История сообщений">
          <MessageScrollerContent className="gap-2 p-3">
            {["Сводка заказов готова.", "Проверь данные по каналам.", "Фильтры применены.", "В отчёте 135 заказов.", "Готов файл CSV.", "Отчёт отправлен."].map((text) => (
              <MessageScrollerItem key={text} messageId={text}>
                <Bubble variant="secondary"><BubbleContent>{text}</BubbleContent></Bubble>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton direction="start" /><MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
};
