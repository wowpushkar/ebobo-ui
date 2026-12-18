import {
  Bubble,
  BubbleContent,
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@ebobo/ui";

export default function Example() {
  return (
    <MessageScrollerProvider defaultScrollPosition="start">
      <MessageScroller className="h-56 max-w-sm rounded-lg border">
        <MessageScrollerViewport aria-label="История сообщений">
          <MessageScrollerContent className="gap-2 p-3">
            {[
              "Сводка заказов готова.",
              "Проверь данные по каналам.",
              "Фильтры применены.",
              "В отчёте 135 заказов.",
              "Готов файл CSV.",
              "Отчёт отправлен.",
            ].map((text) => (
              <MessageScrollerItem key={text} messageId={text}>
                <Bubble variant="secondary">
                  <BubbleContent>{text}</BubbleContent>
                </Bubble>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton direction="start" />
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  );
}
