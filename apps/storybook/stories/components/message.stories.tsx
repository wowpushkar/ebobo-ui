import { Avatar, AvatarFallback, Bubble, BubbleContent, Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Message",
  component: Message,
  parameters: { docs: {
    description: { component: "Собирает сообщение с автором, аватаром, временем и содержимым. Bubble можно использовать внутри." },
    story: { height: "250px" },
  } },
} satisfies Meta;
export default meta;

export const Example: StoryObj = {
  name: "Пример",
  render: () => (
    <MessageGroup className="max-w-sm">
      <Message>
        <MessageAvatar><Avatar size="sm"><AvatarFallback>АК</AvatarFallback></Avatar></MessageAvatar>
        <MessageContent>
          <MessageHeader>Алекс Ким</MessageHeader>
          <Bubble variant="secondary"><BubbleContent>Отчёт готов к просмотру.</BubbleContent></Bubble>
          <MessageFooter><time dateTime="11:00">11:00</time></MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
};
