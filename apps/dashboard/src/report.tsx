import { useState } from "react";
import { Copy, Download, ListFilter } from "@ebobo/ui/icons";
import { toast } from "sonner";
import {
  Alert, AlertDescription, AlertTitle, Button, Card, CardAction, CardContent, CardDescription, CardHeader,
  CardTitle, Checkbox, Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList,
  Input, Label, Popover, PopoverContent, PopoverTrigger, Progress, RadioGroup, RadioGroupItem, Slider,
  Switch, Tabs, TabsContent, TabsList, TabsTrigger, Textarea, ToggleGroup, ToggleGroupItem,
} from "@ebobo/ui";
import { channels, money, statusKeys, statuses, summarize, type Channel, type Order, type Status } from "./data";
import { csvContent, downloadFile } from "./download";
import { SelectField } from "./fields";
import { ReportAttachment, ReportExportWizard, type ReportFile, type ReportFormat, type ReportGroup } from "./report-export";

type Measure = "orders" | "revenue" | "share";
type Report = {
  title: string;
  customer: string;
  status: Status | "all";
  minimum: number | null;
  channels: Channel[];
  group: ReportGroup;
  measures: Measure[];
  showEmpty: boolean;
  maxRows: number;
  note: string;
  format: ReportFormat;
};

const initialReport: Report = {
  title: "Сводка продаж", customer: "", status: "all", minimum: null, channels: [], group: "channel",
  measures: ["orders", "revenue", "share"], showEmpty: false, maxRows: 4, note: "", format: "csv",
};
const labels = { orders: "Заказы", revenue: "Выручка", share: "Доля выручки" };
const measures = Object.entries(labels) as [Measure, string][];
const statusOptions = [{ value: "all" as const, label: "Все статусы" }, ...statusKeys.map((value) => ({ value, label: statuses[value].label }))];

export function ChannelPicker({ value, onChange, label = "Каналы продаж" }: {
  value: Channel[];
  onChange: (value: Channel[]) => void;
  label?: string;
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" aria-label={label} className="w-full justify-between">
          <span className="truncate">{!value.length ? "Все каналы" : value.length === 1 ? value[0] : `Выбрано ${value.length}`}</span><ListFilter />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="grid w-56 gap-3 p-3" align="start">
        <strong className="text-sm">{label}</strong>
        {channels.map((channel) => (
          <Label key={channel} className="cursor-pointer">
            <Checkbox checked={value.includes(channel)}
              onCheckedChange={(checked) => onChange(checked ? [...value, channel] : value.filter((item) => item !== channel))} />
            {channel}
          </Label>
        ))}
        {!!value.length && <Button variant="ghost" size="sm" onClick={() => onChange([])}>Очистить каналы</Button>}
      </PopoverContent>
    </Popover>
  );
}

export function ReportBuilder({ orders }: { orders: Order[] }) {
  const [report, setReport] = useState(initialReport);
  const [invalid, setInvalid] = useState(false);
  const update = (patch: Partial<Report>) => setReport((current) => ({ ...current, ...patch }));
  const customers = [...new Set(orders.map((order) => order.customer))].sort((a, b) => a.localeCompare(b, "ru"));
  const query = report.customer.trim().toLocaleLowerCase("ru");
  const matches = orders.filter((order) => (
    order.customer.toLocaleLowerCase("ru").includes(query)
    && (report.status === "all" || order.status === report.status)
    && order.amount >= (report.minimum ?? 0)
    && (!report.channels.length || report.channels.includes(order.channel))
  ));
  const totals = summarize(matches);
  const groups = report.group === "channel" ? channels.map((key) => ({ key, label: key })) : statusKeys.map((key) => ({ key, label: statuses[key].plural }));
  const rows = groups.map(({ key, label }) => {
    const data = summarize(matches.filter((order) => order[report.group] === key));
    return { label, orders: data.orders, revenue: data.revenue, share: totals.revenue ? Math.round(data.revenue / totals.revenue * 100) : 0 };
  }).filter((row) => report.showEmpty || row.orders > 0).sort((a, b) => b.revenue - a.revenue || b.orders - a.orders);
  const title = report.title.trim();
  const note = report.note.trim();
  const visible = measures.filter(([key]) => report.measures.includes(key));
  const summary = rows.map((row) => ({ Группа: row.label, ...Object.fromEntries(visible.map(([key, label]) => [label, row[key]])) }));
  const file: ReportFile = report.format === "json" ? {
    name: "meridian-report.json", format: "json", mime: "application/json;charset=utf-8",
    content: JSON.stringify({ title, note, summary }, null, 2),
  } : {
    name: "meridian-report.csv", format: "csv", mime: "text/csv;charset=utf-8",
    content: csvContent([[title], ...(note ? [["Примечание", note]] : []), ["Группа", ...visible.map(([, label]) => label)],
      ...summary.map((row) => Object.values(row))]),
  };

  function download() {
    if (!title) {
      setInvalid(true);
      toast.error("Укажи название отчёта");
      return;
    }

    downloadFile(file.content, file.mime, file.name);
    toast.success("Отчёт скачан");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${title || initialReport.title}\nЗаказы: ${totals.orders}\nВыручка: ${money(totals.revenue)}`);
      toast.success("Сводка скопирована");
    } catch {
      toast.error("Браузер ограничил доступ к буферу обмена");
    }
  }

  return (
    <div className="builder-grid">
      <Card>
        <CardHeader><CardTitle><h2>Параметры отчёта</h2></CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <Tabs defaultValue="data">
            <TabsList variant="line" className="max-w-full">
              <TabsTrigger value="data">Данные</TabsTrigger>
              <TabsTrigger value="layout">Отображение</TabsTrigger>
              <TabsTrigger value="export">Экспорт</TabsTrigger>
            </TabsList>
            <TabsContent value="data" className="grid gap-3 pt-1">
              <div className="grid gap-1.5"><Label htmlFor="report-title">Название отчёта</Label>
                <Input id="report-title" required value={report.title} maxLength={70} aria-invalid={invalid && !title}
                  onChange={(event) => { setInvalid(false); update({ title: event.target.value }); }} /></div>
              <div className="grid gap-1.5">
                <Label htmlFor="report-customer">Клиент</Label>
                <Combobox<string> items={customers} inputValue={report.customer} onInputValueChange={(customer) => update({ customer })}
                  onValueChange={(customer) => update({ customer: customer ?? "" })}>
                  <ComboboxInput id="report-customer" placeholder="Имя или фамилия" showClear />
                  <ComboboxContent>
                    <ComboboxEmpty>Клиент не найден</ComboboxEmpty>
                    <ComboboxList>{(name: string) => <ComboboxItem key={name} value={name}>{name}</ComboboxItem>}</ComboboxList>
                  </ComboboxContent>
                </Combobox>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <SelectField label="Статус заказа" options={statusOptions} value={report.status} onChange={(status) => update({ status })} />
                <div className="grid gap-1.5"><Label htmlFor="report-minimum">Сумма от, ₽</Label>
                  <Input id="report-minimum" type="number" min={0} placeholder="0" value={report.minimum ?? ""}
                    onChange={(event) => update({ minimum: event.target.value ? Math.max(0, Number(event.target.value)) : null })} />
                </div>
              </div>
              <div className="grid gap-1.5 text-sm font-medium">
                Каналы продаж
                <ChannelPicker value={report.channels} onChange={(channels) => update({ channels })} label="Каналы отчёта" />
              </div>
            </TabsContent>
            <TabsContent value="layout" className="grid gap-4 py-2">
              <fieldset className="grid gap-2">
                <legend className="mb-2 text-sm font-medium">Колонки отчёта</legend>
                {measures.map(([key, label]) => (
                  <Label key={key} className="cursor-pointer">
                    <Checkbox checked={report.measures.includes(key)} onCheckedChange={(checked) => update({
                      measures: checked ? [...report.measures, key] : report.measures.filter((item) => item !== key),
                    })} />{label}
                  </Label>
                ))}
              </fieldset>
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="report-empty">Показывать пустые группы</Label><Switch id="report-empty" checked={report.showEmpty}
                  onCheckedChange={(showEmpty) => update({ showEmpty })} />
              </div>
              <div className="grid gap-3 text-sm">
                <div className="flex justify-between"><span>Строк в предпросмотре</span><strong>{report.maxRows}</strong></div>
                <Slider min={1} max={4} value={[report.maxRows]} aria-label="Строк в предпросмотре" onValueChange={([maxRows]) => update({ maxRows })} />
              </div>
            </TabsContent>
            <TabsContent value="export" className="grid gap-3 pt-1">
              <fieldset className="grid gap-2">
                <legend className="mb-1 text-sm font-medium">Формат файла</legend>
                <RadioGroup className="flex gap-4" value={report.format} onValueChange={(format) => update({ format: format as Report["format"] })}>
                  <Label className="cursor-pointer"><RadioGroupItem value="csv" />CSV</Label>
                  <Label className="cursor-pointer"><RadioGroupItem value="json" />JSON</Label>
                </RadioGroup>
              </fieldset>
              <div className="grid gap-1.5"><Label htmlFor="report-note">Примечание к отчёту</Label>
                <Textarea id="report-note" rows={3} maxLength={200} value={report.note} onChange={(event) => update({ note: event.target.value })} /></div>
              <ReportExportWizard format={report.format} group={report.group} onApply={update} />
            </TabsContent>
          </Tabs>
          <div className="flex flex-wrap gap-2">
            <Button onClick={download} disabled={!rows.length}><Download />Скачать отчёт</Button>
            <Button variant="outline" onClick={() => { setReport(initialReport); setInvalid(false); }}>Сбросить отчёт</Button>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle><h2>{title || "Отчёт без названия"}</h2></CardTitle><CardDescription>Предпросмотр</CardDescription>
          <CardAction><Button variant="ghost" size="sm" onClick={copy} disabled={!matches.length} aria-label="Скопировать сводку"><Copy /><span className="hidden sm:inline">Скопировать сводку</span></Button></CardAction>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="report-stats grid grid-cols-2 gap-3 rounded-lg bg-muted p-3">
            <div><p className="text-xs text-muted-foreground">Заказы</p><strong className="text-xl tabular-nums">{totals.orders}</strong></div>
            <div><p className="text-xs text-muted-foreground">Выручка</p><strong className="text-xl tabular-nums">{money(totals.revenue)}</strong></div>
          </div>
          {title && rows.length > 0 && <ReportAttachment file={file} download={download} />}
          <ToggleGroup type="single" variant="outline" aria-label="Группировка отчёта" value={report.group}
            onValueChange={(group) => { if (group) update({ group: group as Report["group"] }); }}>
            <ToggleGroupItem value="channel">По каналам</ToggleGroupItem><ToggleGroupItem value="status">По статусам</ToggleGroupItem>
          </ToggleGroup>
          {rows.length ? <div className="grid">
            {rows.slice(0, report.maxRows).map((row) => (
              <article key={row.label} className="grid gap-1 border-t py-2.5 text-sm">
                <div className="flex justify-between gap-2"><strong>{row.label}</strong>{report.measures.includes("revenue") && <strong>{money(row.revenue)}</strong>}</div>
                {report.measures.includes("orders") && <span className="text-xs text-muted-foreground">Заказы · {row.orders}</span>}
                {report.measures.includes("share") && <div className="flex items-center gap-2"><Progress value={row.share} aria-label={"Доля выручки " + row.label} /><span className="text-xs text-muted-foreground">{row.share}%</span></div>}
              </article>
            ))}
          </div> : <p className="text-sm text-muted-foreground">По этим параметрам заказов нет</p>}
          {note && <Alert><AlertTitle>Примечание</AlertTitle><AlertDescription className="whitespace-pre-line">{note}</AlertDescription></Alert>}
          <Button asChild size="sm" variant="link" className="justify-self-start p-0"><a href="#orders">Открыть таблицу заказов</a></Button>
        </CardContent>
      </Card>
    </div>
  );
}
