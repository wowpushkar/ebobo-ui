import {
  Avatar,
  AvatarFallback,
  Bubble,
  BubbleContent,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@ebobo/ui";

export default function Example() {
  return (
    <MessageGroup className="max-w-sm">
      <Message>
        <MessageAvatar>
          <Avatar size="sm">
            <AvatarFallback>АК</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Алекс Ким</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>Отчёт готов к просмотру.</BubbleContent>
          </Bubble>
          <MessageFooter>
            <time dateTime="11:00">11:00</time>
          </MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
