import { useState, type FormEvent } from "react";
import { ArrowDown, ArrowDownUp, ArrowUp, Check, ChevronLeft, ChevronRight, CircleX, Clock3, Download, Ellipsis, Pencil, ShoppingBag } from "@ebobo/ui/icons";
import { toast } from "sonner";
import {
  Avatar, AvatarFallback, Badge, Button, Card, CardAction, CardContent, CardHeader, CardTitle, Checkbox,
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DropdownMenu,
  DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Input, Label, Pagination, PaginationContent,
  PaginationItem, Popover, PopoverContent, PopoverTrigger, Separator, Sheet, SheetContent,
  SheetDescription, SheetHeader, SheetTitle, Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
  Tabs, TabsList, TabsTrigger, Textarea, Trace, TraceCollapsible, TraceCollapsibleContent,
  TraceCollapsibleTrigger, TraceDescription, TraceIcon, TraceLine, TraceTitle,
} from "@ebobo/ui";
import { DatePicker, SelectField } from "./fields";
import { channels, initials, money, orderCode, shortDate, snapshotDate, statusKeys, statuses, type Order, type Status } from "./data";
import { downloadCsv } from "./download";

export type StatusFilter = Status | "all";
export type Draft = Omit<Order, "id">;
const pageSize = 6;
const statusOptions = statusKeys.map((value) => ({ value, label: statuses[value].label }));
const emptyDraft: Draft = { customer: "", channel: channels[0], status: "fresh", amount: 0, date: snapshotDate, note: "" };

const statusColors = { done: "green", progress: "blue", fresh: "purple", canceled: "red" } as const;

export function StatusBadge({ status }: { status: Status }) {
  return <Badge color={statusColors[status]} className="order-status" data-status={status}>
    <span aria-hidden="true" />{statuses[status].label}
  </Badge>;
}

type SortKey = "id" | "date" | "amount";
const sortFields = [{ key: "id", title: "Заказ" }, { key: "date", title: "Дата" }, { key: "amount", title: "Сумма" }] as const;

export function Orders({ orders, status, onStatus, onDetails, onEdit, reset, overview }: {
  orders: Order[];
  status: StatusFilter;
  onStatus: (value: StatusFilter) => void;
  onDetails: (order: Order) => void;
  onEdit: (order: Order) => void;
  reset: () => void;
  overview: boolean;
}) {
  const [sort, setSort] = useState<{ key: SortKey; ascending: boolean }>({ key: "id", ascending: false });
  const [page, setPage] = useState(1);
  const [picked, setPicked] = useState<number[]>([]);
  const rows = orders.filter((order) => status === "all" || order.status === status).sort((a, b) => {
    const difference = sort.key === "date" ? a.date.localeCompare(b.date) : a[sort.key] - b[sort.key];
    return sort.ascending ? difference : -difference;
  });
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, pages);
  const visible = rows.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const selected = rows.filter((order) => picked.includes(order.id));
  const selection = visible.filter((order) => picked.includes(order.id)).length;

  function exportRows() {
    const output = selected.length ? selected : rows;
    downloadCsv([
      ["Номер", "Клиент", "Статус", "Канал", "Дата", "Сумма"],
      ...output.map((order) => [orderCode(order.id), order.customer, statuses[order.status].label, order.channel, order.date, order.amount]),
    ], "meridian-orders.csv");
    toast.success(`Выгружено заказов: ${output.length}`);
  }

  function sortField({ key, title }: (typeof sortFields)[number], className?: string) {
    const Icon = sort.key !== key ? ArrowDownUp : sort.ascending ? ArrowUp : ArrowDown;
    return (
      <TableHead className={className} aria-sort={sort.key !== key ? "none" : sort.ascending ? "ascending" : "descending"}>
        <Button size="sm" variant="ghost" className="-ml-2 h-7" onClick={() => {
          setSort((current) => ({ key, ascending: current.key === key ? !current.ascending : key !== "date" }));
          setPage(1);
        }}>{title}<Icon className="size-3" aria-hidden="true" /></Button>
      </TableHead>
    );
  }

  return (
    <Card className="orders-card">
      <CardHeader>
        <CardTitle className="inline-flex items-center gap-2">Заказы <Badge variant="secondary">{orders.length}</Badge></CardTitle>
        <CardAction className="flex items-center gap-2">
          {overview && <Button asChild size="sm" variant="link" className="hidden sm:inline-flex"><a href="#orders">Все заказы</a></Button>}
          <Button size="sm" variant="outline" aria-label="Скачать CSV" onClick={exportRows} disabled={!rows.length}><Download /><span className="hidden sm:inline">Скачать CSV</span></Button>
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-3">
        <Tabs value={status} onValueChange={(value) => { onStatus(value as StatusFilter); setPage(1); }}>
          <TabsList className="order-tabs">
            <TabsTrigger value="all">Все заказы</TabsTrigger>
            {statusKeys.map((value) => <TabsTrigger key={value} value={value}>{statuses[value].plural}</TabsTrigger>)}
          </TabsList>
        </Tabs>
        {selected.length > 0 && <div className="flex items-center justify-between gap-2 rounded-md bg-muted px-2 text-sm" role="status">
          <span>Выбрано {selected.length}</span><Button variant="ghost" size="sm" onClick={() => setPicked([])}>Снять выбор</Button>
        </div>}
        <div className="orders-table overflow-hidden rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/45">
                <TableHead className="w-9">
                  <Checkbox aria-label="Выбрать заказы на странице" disabled={!visible.length}
                    checked={visible.length > 0 && selection === visible.length ? true : selection > 0 ? "indeterminate" : false}
                    onCheckedChange={(checked) => setPicked((current) => checked === true
                      ? [...new Set([...current, ...visible.map(({ id }) => id)])]
                      : current.filter((id) => !visible.some((order) => order.id === id)))} />
                </TableHead>
                {sortField(sortFields[0])}
                <TableHead className="hidden sm:table-cell">Клиент</TableHead>
                <TableHead className="hidden sm:table-cell">Статус</TableHead>
                <TableHead className="hidden lg:table-cell">Канал</TableHead>
                {sortField(sortFields[1], "hidden lg:table-cell")}
                {sortField(sortFields[2], "text-right")}
                <TableHead className="w-10"><span className="sr-only">Действия</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((order) => (
                <TableRow key={order.id} data-state={picked.includes(order.id) ? "selected" : undefined}>
                  <TableCell><Checkbox aria-label={"Выбрать " + orderCode(order.id)} checked={picked.includes(order.id)}
                    onCheckedChange={(checked) => setPicked((current) => checked ? [...current, order.id] : current.filter((id) => id !== order.id))} /></TableCell>
                  <TableCell>
                    <Button size="sm" variant="link" className="order-code h-auto p-0" onClick={() => onDetails(order)}>{orderCode(order.id)}</Button>
                    <span className="mobile-customer block text-xs text-muted-foreground sm:hidden">{order.customer}</span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <div className="flex items-center gap-2"><Avatar size="sm"><AvatarFallback>{initials(order.customer)}</AvatarFallback></Avatar>{order.customer}</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell"><StatusBadge status={order.status} /></TableCell>
                  <TableCell className="hidden lg:table-cell">{order.channel}</TableCell>
                  <TableCell className="hidden lg:table-cell">{shortDate(order.date)}</TableCell>
                  <TableCell className="text-right font-medium tabular-nums">
                    {money(order.amount)}
                    <div className="mt-1 sm:hidden"><StatusBadge status={order.status} /></div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild><Button size="icon-sm" variant="ghost" aria-label={"Действия заказа " + orderCode(order.id)}><Ellipsis /></Button></DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => onDetails(order)}>Открыть заказ</DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => onEdit(order)}>Редактировать</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {!visible.length && <TableRow><TableCell colSpan={8}>
                <div className="grid justify-items-center gap-2 py-10"><ShoppingBag className="size-5 text-muted-foreground" />
                  Заказы не найдены <Button size="sm" variant="outline" onClick={() => { reset(); setPage(1); }}>Сбросить фильтры</Button></div>
              </TableCell></TableRow>}
            </TableBody>
          </Table>
        </div>
        {pages > 1 && <div className="table-pagination flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground tabular-nums">{(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, rows.length)} из {rows.length}</span>
          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              <PaginationItem><Button variant="outline" size="icon-sm" disabled={currentPage === 1} aria-label="Предыдущая страница" onClick={() => setPage(currentPage - 1)}><ChevronLeft /></Button></PaginationItem>
              <PaginationItem><span className="px-2 text-sm tabular-nums" aria-current="page">{currentPage} / {pages}</span></PaginationItem>
              <PaginationItem><Button variant="outline" size="icon-sm" disabled={currentPage === pages} aria-label="Следующая страница" onClick={() => setPage(currentPage + 1)}><ChevronRight /></Button></PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>}
      </CardContent>
    </Card>
  );
}

export function Editor({ order, close, save }: { order?: Order; close: () => void; save: (draft: Draft) => void }) {
  const [draft, setDraft] = useState<Draft>(order ?? emptyDraft);
  const change = (patch: Partial<Draft>) => setDraft((current) => ({ ...current, ...patch }));
  const [invalid, setInvalid] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.customer.trim() || draft.amount <= 0) { setInvalid(true); return; }
    save({ ...draft, customer: draft.customer.trim(), note: draft.note?.trim() });
  }

  return (
    <Dialog open onOpenChange={(open) => { if (!open) close(); }}>
      <DialogContent className="max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
        <DialogHeader><DialogTitle>{order ? "Редактировать " + orderCode(order.id) : "Новый заказ"}</DialogTitle><DialogDescription className="sr-only">Поля заказа</DialogDescription></DialogHeader>
        <form className="grid gap-4" onSubmit={submit}>
          <div className="grid gap-1.5">
            <Label htmlFor="order-customer">Клиент</Label>
            <Input id="order-customer" required maxLength={70} placeholder="Имя и фамилия" value={draft.customer} aria-invalid={invalid && !draft.customer.trim()}
              onChange={(event) => change({ customer: event.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="order-total">Сумма, ₽</Label>
              <Input id="order-total" type="number" min={1} max={1_000_000} required value={draft.amount || ""} aria-invalid={invalid && draft.amount <= 0}
                onChange={(event) => change({ amount: Number(event.target.value) })} />
            </div>
            <SelectField label="Статус" value={draft.status} options={statusOptions} onChange={(status) => change({ status })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <SelectField label="Канал" value={draft.channel} options={channels.map((value) => ({ value, label: value }))} onChange={(channel) => change({ channel })} />
            <DatePicker label="Дата заказа" value={draft.date} onChange={(date) => change({ date })} />
          </div>
          <div className="grid gap-1.5"><Label htmlFor="order-note">Комментарий</Label>
            <Textarea id="order-note" rows={2} maxLength={180} value={draft.note ?? ""} onChange={(event) => change({ note: event.target.value })} />
          </div>
          <DialogFooter><Button type="button" variant="outline" onClick={close}>Отмена</Button><Button type="submit">Сохранить</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function Details({ order, close, edit, cancel }: { order: Order; close: () => void; edit: () => void; cancel: () => void }) {
  const [confirm, setConfirm] = useState(false);
  const StatusIcon = { fresh: Clock3, progress: Clock3, done: Check, canceled: CircleX }[order.status];
  return (
    <Sheet open onOpenChange={(open) => { if (!open) close(); }}>
      <SheetContent className="overflow-y-auto sm:max-w-sm">
        <SheetHeader><SheetTitle>{orderCode(order.id)}</SheetTitle><SheetDescription>Детали заказа</SheetDescription></SheetHeader>
        <div className="grid gap-4 px-4 pb-4">
          <div className="flex items-center gap-3"><Avatar className="size-11"><AvatarFallback>{initials(order.customer)}</AvatarFallback></Avatar>
            <div><h2 className="mb-1 text-lg font-semibold">{order.customer}</h2><StatusBadge status={order.status} /></div>
          </div>
          <Separator />
          <dl className="details-list grid gap-2 text-sm">
            <div><dt>Сумма</dt><dd>{money(order.amount)}</dd></div><div><dt>Канал</dt><dd>{order.channel}</dd></div>
            <div><dt>Принят</dt><dd>{shortDate(order.date)}</dd></div>
            {order.note && <div><dt>Комментарий</dt><dd>{order.note}</dd></div>}
          </dl>
          <Separator />
          <section aria-label="Этапы заказа" className="grid gap-3">
            <h3 className="text-sm font-semibold">Этапы заказа</h3>
            <Trace>
              <TraceCollapsible>
                <TraceCollapsibleTrigger>
                  <TraceLine><TraceIcon><ShoppingBag /></TraceIcon><TraceTitle>Заказ оформлен</TraceTitle>
                    <TraceDescription>{shortDate(order.date)}</TraceDescription></TraceLine>
                </TraceCollapsibleTrigger>
                <TraceCollapsibleContent>Канал · {order.channel}</TraceCollapsibleContent>
              </TraceCollapsible>
              <TraceLine status={order.status === "canceled" ? "error" : order.status === "progress" ? "running" : undefined}>
                <TraceIcon><StatusIcon /></TraceIcon><TraceTitle>{statuses[order.status].label}</TraceTitle>
                <TraceDescription>Текущий статус</TraceDescription>
              </TraceLine>
            </Trace>
          </section>
          <div className="flex flex-wrap gap-2">
            <Button onClick={edit}><Pencil /> Изменить</Button>
            {order.status !== "done" && order.status !== "canceled" && <Popover open={confirm} onOpenChange={setConfirm}>
              <PopoverTrigger asChild><Button variant="outline">Отменить заказ</Button></PopoverTrigger>
              <PopoverContent className="grid w-56 gap-2" align="start">
                <strong className="text-sm">Отменить заказ?</strong>
                <Button variant="destructive" size="sm" onClick={() => { cancel(); setConfirm(false); }}>Подтвердить отмену</Button>
              </PopoverContent>
            </Popover>}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
