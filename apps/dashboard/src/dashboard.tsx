import { useEffect, useState, type CSSProperties } from "react";
import { Bell, ChartColumn, Clock3, LayoutDashboard, Moon, Plus, Search, Settings2, ShoppingBag, Sun, Zap, FileChartColumn } from "@ebobo/ui/icons";
import { toast } from "sonner";
import {
  Avatar, AvatarFallback, Badge, Breadcrumb, BreadcrumbItem,
  BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, Button, Card, CardContent,
  EboboProvider, Input, Label, Popover, PopoverContent,
  PopoverTrigger, Separator, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel,
  SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider,
  SidebarTrigger, Tabs, TabsList, TabsTrigger, Toaster, Tooltip, TooltipContent, TooltipTrigger,
  useSidebar,
} from "@ebobo/ui";
import { Activity } from "./activity";
import { Channels, Metrics, StatusChart, Trends } from "./analytics";
import { AppearanceSheet, fonts, useAppearance } from "./appearance";
import {
  inRange, initialOrders, monthLabel, orderCode, previousRange, rangeFor, readStore, series,
  summarize, writeStore, type Channel, type Order, type Range,
} from "./data";
import { PeriodPicker } from "./fields";
import { Details, Editor, Orders, type Draft, type StatusFilter } from "./orders";
import { ChannelPicker, ReportBuilder } from "./report";

const views = {
  overview: { label: "Обзор", heading: "Обзор операций", icon: LayoutDashboard },
  orders: { label: "Заказы", heading: "Управление заказами", icon: ShoppingBag },
  analytics: { label: "Аналитика", heading: "Аналитика продаж", icon: ChartColumn },
  report: { label: "Конструктор отчёта", heading: "Конструктор отчёта", icon: FileChartColumn },
  activity: { label: "Активность", heading: "Активность", icon: Clock3 },
} as const;
type View = keyof typeof views;
const routes = Object.entries(views) as [View, (typeof views)[View]][];
const defaultFilters = { search: "", channels: [] as Channel[], minimum: null as number | null };
const ordersKey = "meridian-ebobo-orders-v1";

function locationView(): View {
  const key = window.location.hash.slice(1);
  return Object.hasOwn(views, key) ? key as View : "overview";
}

function SideNavigation({ view }: { view: View }) {
  const { setOpenMobile } = useSidebar();
  return (
    <Sidebar variant="sidebar">
      <SidebarHeader className="px-3 py-5">
        <SidebarMenu><SidebarMenuItem>
          <SidebarMenuButton size="lg" asChild>
            <a href="#overview" onClick={() => setOpenMobile(false)}>
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><Zap className="size-4" /></span>
              <span className="grid leading-tight"><strong>Меридиан</strong><small className="text-xs text-muted-foreground">Панель операций</small></span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem></SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Рабочее пространство</SidebarGroupLabel>
          <SidebarMenu>
            {routes.map(([path, { label, icon: Icon }]) => (
              <SidebarMenuItem key={path}>
                <SidebarMenuButton isActive={view === path} asChild>
                  <a href={"#" + path} aria-current={view === path ? "page" : undefined} onClick={() => setOpenMobile(false)}><Icon aria-hidden="true" /><span>{label}</span></a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="gap-3 px-4 pb-5">
        <Badge variant="outline" className="self-start">Ebobo UI</Badge>
        <Separator />
        <div className="flex items-center gap-2"><Avatar><AvatarFallback>АК</AvatarFallback></Avatar>
          <span className="grid leading-tight"><strong className="text-sm">Алекс Ким</strong><small className="text-xs text-muted-foreground">Операции</small></span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

const normalize = (value: string) => value.trim().toLocaleLowerCase("ru").replaceAll("ё", "е");

export function Dashboard() {
  const { appearance, setAppearance, dark } = useAppearance();
  const [view, setView] = useState(locationView);
  const [range, setRange] = useState<Range>(() => rangeFor(30));
  const [filters, setFilters] = useState(defaultFilters);
  const [status, setStatus] = useState<StatusFilter>("all");
  const [chartView, setChartView] = useState("trend");
  const [orders, setOrders] = useState(() => readStore(ordersKey, initialOrders));
  const [settings, setSettings] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [detailId, setDetailId] = useState<number>();
  const [editorId, setEditorId] = useState<number | "new">();

  useEffect(() => {
    function sync() { setView(locationView()); setNotifications(false); window.scrollTo({ top: 0 }); }
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => writeStore(ordersKey, orders), [orders]);

  const search = normalize(filters.search);
  const matches = orders.filter((order) => (
    (!filters.channels.length || filters.channels.includes(order.channel))
    && order.amount >= (filters.minimum ?? 0)
    && normalize(order.customer + " " + orderCode(order.id)).includes(search)
  ));
  const current = matches.filter((order) => inRange(order, range));
  const priorRange = previousRange(range);
  const prior = matches.filter((order) => inRange(order, priorRange));
  const fresh = orders.filter((order) => order.status === "fresh" && inRange(order, range));
  const details = orders.find(({ id }) => id === detailId);
  const edited = orders.find(({ id }) => id === editorId);
  const chartOrders = status === "all" ? current : current.filter((order) => order.status === status);
  const showSummary = view === "overview" || view === "analytics";
  const buckets = showSummary ? series(current, range) : [];
  const previous = showSummary && appearance.compare ? series(prior, priorRange) : [];
  const hasFilters = Boolean(filters.search || filters.minimum !== null || filters.channels.length || status !== "all");

  function reset() { setFilters(defaultFilters); setStatus("all"); }

  function save(draft: Draft) {
    if (editorId === "new") {
      const id = Math.max(1000, ...orders.map((order) => order.id)) + 1;
      setOrders([{ ...draft, id }, ...orders]);
      toast.success(`Заказ ${orderCode(id)} создан`);
    } else {
      setOrders((current) => current.map((order) => order.id === editorId ? { ...order, ...draft } : order));
      toast.success("Изменения сохранены");
    }
    setEditorId(undefined);
  }

  return (
    <EboboProvider theme={{ name: appearance.palette, mode: appearance.modes[appearance.palette] }} density={appearance.density} accent={appearance.accent}
      mesh={appearance.mesh} buttonGradient={appearance.buttonGradient}
      fontFamily={fonts[appearance.typeface]} iconPack={appearance.iconPack} iconStroke={appearance.iconStroke}>
      <SidebarProvider style={{ "--sidebar-width": "220px" } as CSSProperties}>
        <a className="skip-link" href="#dashboard-content" onClick={(event) => {
          event.preventDefault();
          document.getElementById("dashboard-content")?.focus();
        }}>К содержимому</a>
        <SideNavigation view={view} />
        <SidebarInset className="dashboard-body">
          <header className="top-bar">
            <div className="flex min-w-0 items-center gap-2">
              <SidebarTrigger aria-label="Переключить меню" className="md:hidden" />
              <Breadcrumb>
                <BreadcrumbList className="flex-nowrap">
                  <BreadcrumbItem><BreadcrumbLink href="#overview">Меридиан</BreadcrumbLink></BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem><BreadcrumbPage className="top-current">{views[view].label}</BreadcrumbPage></BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Сменить режим" onClick={() => setAppearance({ ...appearance, modes: { ...appearance.modes, [appearance.palette]: dark ? "light" : "dark" } })}>
                    {dark ? <Sun /> : <Moon />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Сменить тему</TooltipContent>
              </Tooltip>
              <Popover open={notifications} onOpenChange={setNotifications}>
                <PopoverTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Уведомления" className="relative">
                    <Bell />{fresh.length > 0 && <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-destructive" />}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="grid w-64 gap-2" align="end">
                  <strong className="text-sm">Новые заказы</strong>
                  {!fresh.length && <p className="text-sm text-muted-foreground">В этом периоде новых заказов нет.</p>}
                  {fresh.slice(0, 3).map((order) => <Button key={order.id} size="sm" variant="ghost" className="justify-between"
                    onClick={() => { setNotifications(false); setDetailId(order.id); }}><strong>{orderCode(order.id)}</strong>{order.customer}</Button>)}
                  <Button asChild size="sm" variant="outline"><a href="#activity" onClick={() => setNotifications(false)}>Вся активность</a></Button>
                </PopoverContent>
              </Popover>
              <Button variant="outline" aria-label="Настройки внешнего вида" onClick={() => setSettings(true)}><Settings2 /><span className="hidden sm:inline">Внешний вид</span></Button>
            </div>
          </header>
          <div className="dashboard-content" id="dashboard-content" tabIndex={-1}>
            <header className="page-heading">
              <div>
                <p className="mb-1 text-xs text-muted-foreground">{monthLabel(range[1])} · Демоданные</p>
                <h1 className="page-title">{views[view].heading}</h1>
              </div>
              <div className="page-actions">
                <PeriodPicker value={range} onChange={setRange} />
                <Button onClick={() => setEditorId("new")}><Plus />Новый заказ</Button>
              </div>
            </header>
            {view !== "report" && (
              <Card className="filter-card" aria-label="Фильтры данных">
                <CardContent className="filter-fields">
                  <div className="grid min-w-0 gap-1.5">
                    <Label htmlFor="dashboard-search">Поиск заказов</Label>
                    <div className="relative"><Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input className="pl-8" id="dashboard-search" placeholder="Клиент или №" value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value })} />
                    </div>
                  </div>
                  <div className="grid min-w-0 gap-1.5 text-sm font-medium"><span>Каналы продаж</span>
                    <ChannelPicker value={filters.channels} onChange={(channels) => setFilters({ ...filters, channels })} /></div>
                  <div className="grid min-w-0 gap-1.5">
                    <Label htmlFor="order-minimum">Сумма от, ₽</Label>
                    <Input id="order-minimum" type="number" min={0} placeholder="0" value={filters.minimum ?? ""}
                      onChange={(event) => setFilters({ ...filters, minimum: event.target.value ? Math.max(0, Number(event.target.value)) : null })} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button variant="outline" disabled={!hasFilters} onClick={reset}>Сбросить</Button>
                    <Button asChild variant="link" className="p-0"><a href="#report">Конструктор отчёта</a></Button>
                  </div>
                </CardContent>
              </Card>
            )}
            {showSummary && <>
              <Metrics current={summarize(current)} previous={summarize(prior)} buckets={buckets} compare={appearance.compare} />
              <section className="grid gap-3" aria-label="Графики и каналы продаж">
                {view === "overview" && (
                  <Tabs value={chartView} onValueChange={setChartView}>
                    <TabsList variant="line"><TabsTrigger value="trend">Динамика</TabsTrigger><TabsTrigger value="channels">По каналам</TabsTrigger></TabsList>
                  </Tabs>
                )}
                <div className="chart-grid">
                  {view === "overview" && chartView === "channels" ? <Channels orders={chartOrders} />
                    : <Trends range={range} buckets={buckets} previous={previous} compare={appearance.compare} />}
                  <StatusChart orders={current} selected={status} onSelect={setStatus} />
                </div>
              </section>
            </>}
            {(view === "overview" || view === "orders") && <Orders orders={current} status={status} onStatus={setStatus} overview={view === "overview"}
              reset={reset} onDetails={(order) => setDetailId(order.id)} onEdit={(order) => setEditorId(order.id)} />}
            {view === "analytics" && <Channels orders={chartOrders} />}
            {view === "activity" && <Activity orders={current} onDetails={(order) => setDetailId(order.id)} />}
            {view === "report" && <ReportBuilder orders={orders.filter((order) => inRange(order, range))} />}
          </div>
        </SidebarInset>
        <AppearanceSheet open={settings} onOpen={setSettings} value={appearance} onChange={setAppearance} />
        {details && <Details key={details.id} order={details} close={() => setDetailId(undefined)} edit={() => {
          setDetailId(undefined); setEditorId(details.id);
        }} cancel={() => {
          setOrders((current) => current.map((order) => order.id === details.id ? { ...order, status: "canceled" } : order));
          toast.success(`Заказ ${orderCode(details.id)} отменён`);
        }} />}
        {editorId !== undefined && <Editor key={editorId} order={edited} save={save} close={() => setEditorId(undefined)} />}
        <Toaster position="bottom-right" />
      </SidebarProvider>
    </EboboProvider>
  );
}
