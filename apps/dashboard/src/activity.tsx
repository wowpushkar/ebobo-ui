import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowDownUp, Bell, FileChartColumn, SendHorizontal } from "@ebobo/ui/icons";
import {
  Alert, AlertDescription, AlertTitle, Avatar, AvatarFallback, Bubble, BubbleContent, Button, Card,
  CardAction, CardContent, CardDescription, CardHeader, CardTitle, Checkbox, DirectionProvider, Input,
  Label, Marker, MarkerContent, MarkerIcon, Message, MessageAvatar, MessageContent, MessageFooter,
  MessageHeader, MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem,
  MessageScrollerProvider, MessageScrollerViewport, useDirection, useMessageScroller,
} from "@ebobo/ui";
import { orderCode, readStore, shortDate, writeStore, type Order } from "./data";
import { StatusBadge } from "./orders";

const messagesKey = "meridian-ebobo-messages-v1";
const timeLabel = new Intl.DateTimeFormat("ru", { hour: "2-digit", minute: "2-digit" });
const examples = [
  { id: "opening", author: "Диспетчер", text: "Сводка за месяц готова. В отчёт попадёт выбранный период." },
  { id: "question", author: "Алекс Ким", text: "Можно разбить выручку по каналам?" },
  { id: "answer", author: "Диспетчер", text: "Да, в настройках группировки. Отменённые заказы не входят в выручку." },
  { id: "report", author: "Алекс Ким", text: "Открою конструктор отчёта, чтобы сверить цифры." },
] as const;

type LocalMessage = { id: string; text: string; sentAt: string };

function Conversation({ latest, onDetails }: { latest?: Order; onDetails: (order: Order) => void }) {
  const [messages, setMessages] = useState<LocalMessage[]>(() => readStore(messagesKey, []));
  const [draft, setDraft] = useState("");
  const shouldScroll = useRef(false);
  const direction = useDirection();
  const { scrollToEnd } = useMessageScroller();

  useEffect(() => writeStore(messagesKey, messages), [messages]);
  useEffect(() => {
    if (shouldScroll.current) {
      shouldScroll.current = false;
      scrollToEnd({ behavior: "auto" });
    }
  }, [messages, scrollToEnd]);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const message = { id: crypto.randomUUID(), text, sentAt: new Date().toISOString() };
    shouldScroll.current = true;
    setMessages((current) => [...current, message]);
    setDraft("");
  }

  return (
    <div className="grid gap-3" dir={direction}>
      <MessageScroller className="h-[20rem] rounded-lg border bg-background">
        <MessageScrollerViewport aria-label="История переписки">
          <MessageScrollerContent className="gap-4 p-3 pb-12">
            {examples.map(({ id, author, text }) => (
              <MessageScrollerItem key={id} messageId={id}>
                <ConversationMessage author={author}>
                  <p>{text}</p>
                  {id === "report" && <Marker asChild className="mt-2">
                    <a href="#report"><MarkerIcon><FileChartColumn /></MarkerIcon><MarkerContent>Конструктор отчёта</MarkerContent></a>
                  </Marker>}
                </ConversationMessage>
              </MessageScrollerItem>
            ))}
            {latest && <MessageScrollerItem messageId="latest-order">
              <ConversationMessage author="Диспетчер">
                <p>Последний заказ за выбранный период.</p>
                <Marker asChild className="mt-2">
                  <button type="button" onClick={() => onDetails(latest)}><MarkerContent>{orderCode(latest.id)}</MarkerContent></button>
                </Marker>
              </ConversationMessage>
            </MessageScrollerItem>}
            {messages.map(({ id, text, sentAt }) => (
              <MessageScrollerItem key={id} messageId={id}>
                <ConversationMessage author="Алекс Ким" sentAt={sentAt}><p className="wrap-anywhere">{text}</p></ConversationMessage>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton direction="start" /><MessageScrollerButton />
      </MessageScroller>
      <form className="flex items-center gap-2" onSubmit={send}>
        <Input aria-label="Сообщение" placeholder="Написать сообщение" maxLength={240}
          value={draft} onChange={(event) => setDraft(event.target.value)} />
        <Button type="submit" size="icon" aria-label="Отправить сообщение" disabled={!draft.trim()}><SendHorizontal /></Button>
      </form>
    </div>
  );
}

function ConversationMessage({ author, sentAt, children }: {
  author: "Алекс Ким" | "Диспетчер";
  sentAt?: string;
  children: React.ReactNode;
}) {
  const own = author === "Алекс Ким";
  return (
    <Message align={own ? "end" : "start"}>
      <MessageAvatar><Avatar size="sm"><AvatarFallback>{own ? "АК" : "Д"}</AvatarFallback></Avatar></MessageAvatar>
      <MessageContent className="min-w-0">
        <MessageHeader>{author}</MessageHeader>
        <Bubble align={own ? "end" : "start"} variant={own ? "outline" : "secondary"}>
          <BubbleContent className="max-w-[30rem]">{children}</BubbleContent>
        </Bubble>
        {sentAt && <MessageFooter><time dateTime={sentAt}>{timeLabel.format(new Date(sentAt))}</time></MessageFooter>}
      </MessageContent>
    </Message>
  );
}

export function Activity({ orders, onDetails }: { orders: Order[]; onDetails: (order: Order) => void }) {
  const [unprocessed, setUnprocessed] = useState(false);
  const [direction, setDirection] = useState<"ltr" | "rtl">("ltr");
  const timeline = [...orders].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  const fresh = timeline.filter(({ status }) => status === "fresh");
  const recent = (unprocessed ? fresh : timeline).slice(0, 10);

  return (
    <div className="activity-grid">
      <Card>
        <CardHeader>
          <CardTitle><h2 className="text-lg font-semibold tracking-tight">Последние события</h2></CardTitle>
          <CardDescription>Заказы за выбранный период</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Label className="cursor-pointer justify-self-start"><Checkbox checked={unprocessed}
            onCheckedChange={(value) => setUnprocessed(value === true)} />Только новые</Label>
          {fresh.length > 0 && <Alert><Bell /><AlertTitle>Новые заказы</AlertTitle>
            <AlertDescription>За выбранный период поступило {fresh.length} новых заказов.</AlertDescription>
          </Alert>}
          {recent.length ? <ul className="grid">
            {recent.map((order) => <li key={order.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b py-2 text-sm last:border-0">
              <time dateTime={order.date} className="w-16 shrink-0 text-muted-foreground">{shortDate(order.date)}</time>
              <Button className="h-auto p-0" variant="link" onClick={() => onDetails(order)}>{orderCode(order.id)}</Button>
              <span>{order.customer}</span><StatusBadge status={order.status} />
            </li>)}
          </ul> : <p className="text-sm text-muted-foreground">Событий за этот период нет</p>}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle><h2 className="text-lg font-semibold tracking-tight">Переписка</h2></CardTitle>
          <CardDescription>Сообщения сохраняются в этом браузере</CardDescription>
          <CardAction>
            <Button size="icon-sm" variant="outline" aria-label="Переписка справа налево" title="Переписка справа налево"
              aria-pressed={direction === "rtl"} onClick={() => setDirection(direction === "ltr" ? "rtl" : "ltr")}><ArrowDownUp className="rotate-90" /></Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <DirectionProvider dir={direction}>
            <MessageScrollerProvider defaultScrollPosition="end">
              <Conversation latest={timeline[0]} onDetails={onDetails} />
            </MessageScrollerProvider>
          </DirectionProvider>
        </CardContent>
      </Card>
    </div>
  );
}
