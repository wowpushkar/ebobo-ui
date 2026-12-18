import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Pie, PieChart, XAxis, YAxis } from "recharts";
import { ChartNoAxesColumn, CircleCheck, CreditCard, RussianRuble, ShoppingBag } from "@ebobo/ui/icons";
import {
  Button, Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle, ChartContainer,
  ChartTooltip, ChartTooltipContent, Progress, Table, TableBody, TableCell, TableHead, TableHeader,
  TableRow, ToggleGroup, ToggleGroupItem, type ChartConfig,
} from "@ebobo/ui";
import {
  channels, countLabel, money, series, shortDate, statusKeys, statuses, summarize,
  type Order, type Range, type Status,
} from "./data";

type Summary = ReturnType<typeof summarize>;
type Bucket = ReturnType<typeof series>[number];

const metrics = [
  { key: "revenue", title: "Выручка", icon: RussianRuble, format: money },
  { key: "orders", title: "Заказы", icon: ShoppingBag, format: countLabel },
  { key: "average", title: "Средний чек", icon: CreditCard, format: money },
  { key: "completion", title: "Выполнено", icon: CircleCheck, format: (value: number) => value.toFixed(0) + "%" },
] as const;
const trendConfig = {
  current: { label: "Текущий период", color: "var(--primary)" },
  prior: { label: "Прошлый период", color: "var(--comparison-series)" },
} satisfies ChartConfig;
const statusColor: Record<Status, string> = {
  done: "var(--primary)", progress: "var(--chart-2)", fresh: "var(--chart-1)", canceled: "var(--chart-4)",
};

export function Metrics({ current, previous, buckets, compare }: {
  current: Summary;
  previous: Summary;
  buckets: Bucket[];
  compare: boolean;
}) {
  return (
    <section className="metrics-grid" aria-label="Ключевые показатели">
      {metrics.map(({ key, title, icon: Icon, format }) => {
        const values = buckets.map((bucket) => bucket[key]);
        const max = Math.max(1, ...values);
        const delta = previous[key] ? (current[key] - previous[key]) / previous[key] * 100 : null;
        const formattedDelta = delta === null ? "" : (delta > 0 ? "+" : "") + delta.toFixed(1).replace(".", ",") + "%";
        return (
          <Card className="metric-card" key={key}>
            <CardHeader>
              <CardDescription>{title}</CardDescription>
              <CardAction><Icon className="size-4 text-muted-foreground" aria-hidden="true" /></CardAction>
            </CardHeader>
            <CardContent>
              <strong className="metric-number">{format(current[key])}</strong>
              <div className="metric-bottom">
                <span className="text-xs text-muted-foreground">
                  {compare && delta !== null ? <><b className={delta < 0 ? "text-destructive" : "text-foreground"}>{formattedDelta}</b> к прошлому периоду</> : "За выбранный период"}
                </span>
                <span className="metric-spark" aria-hidden="true">
                  {values.map((value, index) => <i key={index} style={{ height: Math.max(8, value / max * 100) + "%" }} />)}
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}

export function Trends({ buckets, previous, range, compare }: {
  buckets: Bucket[];
  previous: Bucket[];
  range: Range;
  compare: boolean;
}) {
  const [metric, setMetric] = useState<"revenue" | "orders">("revenue");
  const format = metric === "revenue" ? money : countLabel;
  const points = buckets.map(({ period, ...value }, index) => ({
    date: shortDate(period[0]),
    interval: period[0] === period[1] ? shortDate(period[0]) : shortDate(period[0]) + " — " + shortDate(period[1]),
    current: value[metric],
    prior: previous[index]?.[metric] ?? 0,
  }));
  const total = points.reduce((sum, point) => sum + point.current, 0);

  return (
    <Card className="trend-card">
      <CardHeader>
        <CardTitle><h2>Динамика</h2></CardTitle>
        <CardDescription>{shortDate(range[0])} — {shortDate(range[1])}</CardDescription>
        <CardAction>
          <ToggleGroup type="single" size="sm" variant="outline" aria-label="Показатель графика" value={metric}
            onValueChange={(value) => { if (value) setMetric(value as typeof metric); }}>
            <ToggleGroupItem value="revenue">Выручка</ToggleGroupItem>
            <ToggleGroupItem value="orders">Заказы</ToggleGroupItem>
          </ToggleGroup>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="mb-1 flex flex-wrap items-baseline gap-x-2">
          <strong className="text-xl font-semibold tracking-tight tabular-nums">{format(total)}</strong>
          <span className="text-xs text-muted-foreground">За выбранный период</span>
          {metric === "revenue" && <span className="ml-auto text-xs text-muted-foreground">тыс. ₽</span>}
        </div>
        <ChartContainer className="trend-chart h-[178px] w-full" config={trendConfig}>
          <BarChart accessibilityLayer data={points} margin={{ left: 0, right: 3, top: 10, bottom: 1 }} barGap={3}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={7} minTickGap={15} />
            <YAxis width={32} tickLine={false} axisLine={false} tickMargin={4}
              tickFormatter={(value: number) => String(metric === "revenue" ? value / 1000 : value)} />
            <ChartTooltip content={<ChartTooltipContent labelFormatter={(_, payload) => payload[0]?.payload.interval} formatter={(value, key) => (
              <div className="flex flex-1 items-center justify-between gap-5">
                <span>{key === "prior" ? "Прошлый период" : "Текущий период"}</span><strong>{format(Number(value))}</strong>
              </div>
            )} />} />
            {compare && <Bar dataKey="prior" fill="var(--color-prior)" radius={[4, 4, 0, 0]} maxBarSize={17} isAnimationActive={false} />}
            <Bar dataKey="current" fill="var(--color-current)" radius={[4, 4, 0, 0]} maxBarSize={17} isAnimationActive={false} />
          </BarChart>
        </ChartContainer>
        <div className="chart-legend">
          <span><i className="bg-primary" />Текущий период</span>
          {compare && <span><i className="comparison-series" />Прошлый период</span>}
        </div>
      </CardContent>
    </Card>
  );
}

export function StatusChart({ orders, selected, onSelect }: {
  orders: Order[];
  selected: Status | "all";
  onSelect: (status: Status | "all") => void;
}) {
  const segments = statusKeys.map((key) => ({ key, count: orders.filter((order) => order.status === key).length, fill: statusColor[key] }));
  const series = segments.filter((part) => part.count > 0);
  const selectedCount = selected === "all" ? orders.length : segments.find((segment) => segment.key === selected)?.count ?? 0;
  const config = Object.fromEntries(segments.map(({ key, fill }) => [key, { label: statuses[key].plural, color: fill }]));

  return (
    <Card>
      <CardHeader>
        <CardTitle><h2>Заказы по статусам</h2></CardTitle>
        <CardDescription>За выбранный период</CardDescription>
        <CardAction><ChartNoAxesColumn className="size-4 text-muted-foreground" aria-hidden="true" /></CardAction>
      </CardHeader>
      <CardContent>
        <div className="relative mx-auto mb-2 size-[131px]" role="img" aria-label={segments.map(({ key, count }) => statuses[key].plural + " " + count).join(", ")}>
          <ChartContainer config={config} className="size-full">
            <PieChart>
              <Pie data={series.length ? series : [{ key: "empty", count: 1, fill: "var(--muted)" }]} nameKey="key" dataKey="count"
                innerRadius={49} outerRadius={63} paddingAngle={3} cornerRadius={2} stroke="var(--card)" strokeWidth={1} isAnimationActive={false} />
            </PieChart>
          </ChartContainer>
          <div className="pointer-events-none absolute inset-0 grid content-center justify-items-center text-center">
            <strong className="text-2xl font-semibold tracking-tight tabular-nums">{selectedCount}</strong>
            <span className="text-xs text-muted-foreground">{selected === "all" ? "Всего заказов" : statuses[selected].plural}</span>
          </div>
        </div>
        {segments.map(({ key, fill, count }) => (
          <Button key={key} variant="ghost" size="sm" aria-pressed={selected === key} className="status-legend w-full"
            onClick={() => onSelect(selected === key ? "all" : key)}>
            <span className="flex items-center gap-2"><i className="size-2 rounded-sm" style={{ backgroundColor: fill }} />{statuses[key].plural}</span>
            <strong className="ml-auto tabular-nums">{count}</strong>
            <span className="w-8 text-right text-xs text-muted-foreground">{orders.length ? Math.round(count / orders.length * 100) : 0}%</span>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}

export function Channels({ orders }: { orders: Order[] }) {
  const total = summarize(orders).revenue;
  const rows = channels.map((channel) => ({ channel, ...summarize(orders.filter((order) => order.channel === channel)) }));
  return (
    <Card>
      <CardHeader><CardTitle><h2>Каналы продаж</h2></CardTitle><CardDescription>Объём и вклад каждого канала</CardDescription></CardHeader>
      <CardContent>
        <Table>
          <TableHeader><TableRow><TableHead>Канал</TableHead><TableHead className="text-right">Заказы</TableHead><TableHead className="text-right">Выручка</TableHead><TableHead className="min-w-24">Доля</TableHead></TableRow></TableHeader>
          <TableBody>{rows.map((row) => {
            const share = total ? Math.round(row.revenue / total * 100) : 0;
            return (
              <TableRow key={row.channel}>
                <TableCell>{row.channel}</TableCell><TableCell className="text-right">{row.orders}</TableCell>
                <TableCell className="text-right font-medium">{money(row.revenue)}</TableCell>
                <TableCell><div className="flex items-center gap-2"><Progress value={share} aria-label={"Доля выручки " + row.channel} /><span className="text-xs text-muted-foreground">{share}%</span></div></TableCell>
              </TableRow>
            );
          })}</TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
