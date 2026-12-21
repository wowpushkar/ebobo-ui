import ts from "typescript";
import { palette } from "@ebobo/tokens";
import { inputExamples, type Fields, type Playground } from "../src/controls.ts";

const normal = ["default", "sm"];
const sizes = [...normal, "xs", "lg"];
const variants = ["primary", "outline", "secondary", "ghost", "destructive", "link"];
const outline = ["outline", ...variants.filter((v) => v !== "outline")];
const severity = ["default", "destructive"];
const bubbles = ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"];
const orientation = ["horizontal", "vertical"];
const side = ["bottom", "top", "left", "right"];
const align = ["center", "start", "end"];
const placement = { side, align, sideOffset: [4, 0, 8, 16] };
const toggle = { variant: ["outline", "default"], size: [...normal, "lg"], disabled: false };
const state = { disabled: false, readOnly: false, "aria-invalid": false };

// Keys identify JSX elements in the existing examples. The first choice is the initial value.
const bindings: Record<string, Record<string, Fields>> = {
  accordion: { Accordion: { disabled: false, orientation: ["vertical", "horizontal"] } },
  alert: { Alert: { variant: severity } },
  "alert-dialog": { AlertDialogContent: { size: normal }, AlertDialogAction: { variant: variants, disabled: false } },
  attachment: { Attachment: { size: [...normal, "xs"], orientation, state: ["done", "idle", "uploading", "processing", "error"] }, AttachmentMedia: { variant: ["icon", "image"] } },
  avatar: { Avatar: { size: [...normal, "lg"] } },
  badge: { Badge: {
    variant: ["soft", "solid", "default", ...variants.slice(1)],
    color: ["blue", ...Object.keys(palette).filter(name => name !== "blue")],
  } },
  breadcrumb: { Breadcrumb: { dir: ["ltr", "rtl"] } },
  bubble: { Bubble: { variant: bubbles, align: ["end", "start"] } },
  "button-group": { ButtonGroup: { orientation }, Button: { variant: outline, size: sizes, disabled: false } },
  calendar: { Calendar: { mode: ["range", "single", "multiple"], captionLayout: ["label", "dropdown", "dropdown-months", "dropdown-years"], showOutsideDays: true, buttonVariant: ["ghost", "outline", "secondary", "primary", "destructive", "link"] } },
  card: { Card: { size: normal } },
  carousel: { Carousel: { orientation } },
  chart: { CartesianGrid: { vertical: false }, XAxis: { tickLine: false } },
  checkbox: { Checkbox: { defaultChecked: [true, false, "indeterminate"], disabled: false, "aria-invalid": false } },
  "code-block": { CodeBlock: { variant: severity, size: normal }, CodeBlockContent: { lineNumbers: true, wrap: false } },
  collapsible: { Collapsible: { defaultOpen: false, disabled: false } },
  combobox: { Combobox: { disabled: false, autoHighlight: false }, ComboboxInput: { placeholder: "Выбери канал", showClear: true } },
  command: { Command: { loop: false }, CommandInput: { placeholder: "Поиск команд и разделов…", disabled: false } },
  "context-menu": { ContextMenuItem: { variant: severity, disabled: false, inset: false } },
  "date-picker": { Button: { variant: outline, size: sizes, disabled: false }, PopoverContent: { side } },
  dialog: { DialogContent: { showCloseButton: true }, Dialog: { modal: true } },
  direction: { DirectionProvider: { dir: ["rtl", "ltr"] }, div: { dir: ["rtl", "ltr"] } },
  drawer: { Drawer: { direction: side, dismissible: true } },
  "dropdown-menu": { DropdownMenuContent: { ...placement, align: ["start", "center", "end"] }, DropdownMenuItem: { variant: severity, disabled: false } },
  empty: { EmptyMedia: { variant: ["icon", "default"] } },
  field: { Field: { orientation: ["vertical", "horizontal", "responsive"] }, Input: { disabled: false, readOnly: false } },
  "hover-card": { HoverCardContent: placement, HoverCard: { openDelay: [700, 0, 300, 1000] } },
  icon: { Icon: { name: ["CalendarDays", "Search", "Bell", "ShoppingBag", "CreditCard", "Copy", "Download"], size: [32, 12, 16, 20, 24, 48, 64], strokeWidth: [2, 1, 1.5, 2.5, 3] } },
  input: { Input: { type: Object.keys(inputExamples), placeholder: inputExamples.email.placeholder!, ...state } },
  "input-group": { InputGroupAddon: { align: ["inline-end", "inline-start", "block-start", "block-end"] }, InputGroupInput: { placeholder: "0", ...state } },
  "input-otp": { InputOTP: { disabled: false, inputMode: ["numeric", "text"] }, InputOTPSlot: { "aria-invalid": false } },
  item: { Item: { variant: ["outline", "default", "muted"], size: [...normal, "xs"] } },
  label: { Input: { disabled: false, required: false } },
  marker: { Marker: { variant: ["default", "separator", "border"] } },
  menubar: { MenubarContent: placement, MenubarItem: { variant: severity, disabled: false } },
  message: { Message: { align: ["start", "end"] }, Bubble: { variant: ["secondary", ...bubbles.filter((v) => v !== "secondary")] } },
  "message-scroller": { MessageScrollerProvider: { defaultScrollPosition: ["start", "end"] }, Bubble: { variant: bubbles } },
  "native-select": { NativeSelect: { size: normal, defaultValue: ["store", "retail"], disabled: false, "aria-invalid": false } },
  "navigation-menu": { NavigationMenu: { orientation, viewport: true }, NavigationMenuTrigger: { disabled: false } },
  pagination: { PaginationLink: { size: ["icon", "icon-xs", "icon-sm", "icon-lg", ...sizes] }, PaginationPrevious: { text: "Назад" } },
  popover: { PopoverContent: { ...placement, align: ["start", "center", "end"] }, Popover: { modal: false } },
  progress: { Progress: { value: [68, 0, 25, 50, 75, 100] } },
  questionnaire: { QuestionnaireNext: { variant: variants, size: sizes, disabled: false } },
  "radio-group": { RadioGroup: { orientation: ["vertical", "horizontal"], defaultValue: ["csv", "json"], disabled: false } },
  resizable: { ResizablePanelGroup: { orientation }, ResizableHandle: { withHandle: true } },
  "scroll-area": { ScrollArea: { type: ["hover", "scroll", "auto", "always"], dir: ["ltr", "rtl"] } },
  select: { SelectTrigger: { size: normal, "aria-invalid": false }, Select: { defaultValue: ["week", "month", "quarter"], disabled: false }, SelectContent: { position: ["item-aligned", "popper"] } },
  separator: { Separator: { orientation: ["vertical", "horizontal"], decorative: true } },
  sheet: { SheetContent: { side: ["right", "left", "top", "bottom"], showCloseButton: true } },
  sidebar: { Sidebar: { variant: ["sidebar", "floating", "inset"], side: ["left", "right"], collapsible: ["offcanvas", "icon", "none"] } },
  slider: { Slider: { orientation, step: [2, 1, 4, 6, null], dots: true, showLabels: true, included: true, disabled: false, inverted: false } },
  spinner: { Button: { variant: variants, size: sizes } },
  switch: { Switch: { variant: ["default", "ios"], size: normal, defaultChecked: true, disabled: false, "aria-invalid": false } },
  tabs: { TabsList: { variant: ["default", "line"] }, Tabs: { orientation, defaultValue: ["orders", "channels"] } },
  textarea: { Textarea: { rows: [3, 2, 4, 6, 8], placeholder: "Уточни детали заказа", ...state } },
  toast: { Toaster: { position: ["bottom-left", "bottom-center", "bottom-right", "top-left", "top-center", "top-right"], richColors: false, closeButton: false } },
  toggle: { Toggle: { ...toggle, defaultPressed: false } },
  "toggle-group": { ToggleGroup: { ...toggle, orientation, spacing: [0, 1, 2, 3] } },
  tooltip: { TooltipContent: { ...placement, side: ["top", "bottom", "left", "right"] } },
  trace: { TraceCollapsible: { defaultOpen: false } },
};

// Isolate a single specimen when the introductory demo already shows a collection.
function specimen(imports: string, jsx: string, extra = "") {
  return 'import { ' + imports + ' } from "@ebobo/ui";\n' + extra +
    '\nexport default function Example() {\n  return (\n    ' + jsx + '\n  );\n}';
}

const specimens: Record<string, string> = {
  avatar: specimen("Avatar, AvatarFallback", "<Avatar><AvatarFallback>{args.text}</AvatarFallback></Avatar>"),
  badge: specimen("Badge", "<Badge>{args.text}</Badge>"),
  bubble: specimen("Bubble, BubbleContent", '<Bubble className="w-full max-w-sm"><BubbleContent>{args.text}</BubbleContent></Bubble>'),
  button: specimen("Button", [
    "<Button",
    "      variant={args.variant} size={args.size} hover={args.hover} disabled={args.disabled}",
    '      gradient={args.fill === "project" ? undefined : args.fill === "gradient"}',
    '      aria-label={args.size.startsWith("icon") ? args.text : undefined}',
    "    >",
    '      {args.size.startsWith("icon") ? <ArrowDown /> : args.text}',
    "    </Button>",
  ].join("\n"), 'import { ArrowDown } from "@ebobo/ui/icons";\n'),
  calendar: specimen("Calendar", '<Calendar className="rounded-lg border" />'),
  checkbox: specimen("Checkbox, Label", "<Label><Checkbox /> Выполнены</Label>"),
  icon: specimen("Icon", "<Icon />"),
  slider: specimen("Slider", [
    "<Slider",
    '      aria-label="Радиус карточек"',
    '      className={args.orientation === "vertical" ? "h-52" : "w-full max-w-sm"}',
    "      max={24}",
    "      defaultValue={args.range ? [6, 18] : [args.value]}",
    "      marks={args.marks ? { 0: 0, 6: 6, 12: 12, 18: 18, 24: 24 } : undefined}",
    "    />",
  ].join("\n")),
  switch: specimen("Switch", '<Switch aria-label="Уведомления" />'),
};

// Bind related content as well, e.g. the progress label and its actual value.
type Substitution = [string, string];
const recipes: Record<string, [Fields, ...Substitution[]]> = {
  accordion: [{ type: ["single", "multiple"] }, ['type="single" collapsible defaultValue="summary"', '{...(args.type === "single" ? { type: "single" as const, collapsible: true, defaultValue: "summary" } : { type: "multiple" as const, defaultValue: ["summary"] })}']],
  alert: [{ title: "Данные обновлены" }, ["Данные обновлены", "{args.title}"]],
  "aspect-ratio": [{ ratio: ["16:9", "4:3", "1:1", "3:4"] }, ["16:9", "{args.ratio}"], ["16 / 9", 'Number(args.ratio.split(":")[0]) / Number(args.ratio.split(":")[1])']],
  avatar: [{ text: "АК" }],
  badge: [{ text: "В работе" }],
  breadcrumb: [{ text: "Заказы" }, ["Заказы", "{args.text}"]],
  bubble: [{ text: "Сколько заказов за неделю?" }],
  button: [{ variant: variants, size: [...sizes, "icon", "icon-xs", "icon-sm", "icon-lg"], text: "Сохранить", fill: ["project", "solid", "gradient"], hover: ["lighten", "darken"], disabled: false }],
  card: [{ title: "Выручка" }, ["Выручка", "{args.title}"]],
  carousel: [{ loop: false }, ["<Carousel ", "<Carousel opts={{ loop: args.loop }} "], ["<CarouselContent>", '<CarouselContent className={args.orientation === "vertical" ? "h-28" : undefined}>']],
  chart: [{ radius: [4, 0, 8, 16] }, ["[4, 4, 0, 0]", "[args.radius, args.radius, 0, 0]"]],
  "data-table": [{ pageSize: [3, 2, 4, 6], ascending: true }, ["const size = 3;\n", ""], ["function Example() {", "function Example() {\n  const size = args.pageSize;"], ["useState(true)", "useState<boolean>(args.ascending)"]],
  input: [{ phoneMask: true, passwordToggle: true }, ["Рабочая почта", "{args.inputLabel}"], ['htmlFor="example-email"', 'htmlFor={args.inputId}'],
    ['id="example-email"', 'id={args.inputId}'], ['name="email"', 'name={args.inputName}'],
    ['autoComplete="email"', 'autoComplete={args.autoComplete}\n          mask={args.inputMask}\n          min={args.inputMin}\n          passwordToggle={args.inputToggle}'],
    ['<Button type="submit"', '<Button disabled={args.submitDisabled} type="submit"']],
  kbd: [{ modifier: ["⌘", "Ctrl", "Alt", "Shift"], text: "K" }, ["⌘", "{args.modifier}"], [">K<", ">{args.text}<"]],
  label: [{ text: "Компания" }, ["Компания", "{args.text}"]],
  progress: [{}, ["68%", "{args.value}%"]],
  "radio-group": [{}, ["<RadioGroup ", '<RadioGroup className={args.orientation === "horizontal" ? "flex" : undefined} ']],
  resizable: [{}, ['className="max-w-lg rounded-lg border"', 'className="h-52 max-w-lg rounded-lg border"'], ["Изменить ширину панелей", "Изменить размер панелей"]],
  separator: [{}, ['"flex h-8 items-center gap-3 text-sm"', '{args.orientation === "vertical" ? "flex h-8 items-center gap-3 text-sm" : "grid w-44 gap-3 text-sm"}']],
  skeleton: [{ size: [40, 24, 32, 48, 64], round: true }, ['className="size-10 rounded-full"', 'style={{ width: args.size, height: args.size, borderRadius: args.round ? "50%" : 8 }}']],
  slider: [{ marks: true, range: false, value: [12, 0, 6, 18, 24] }],
  spinner: [{ text: "Собираем отчёт" }, ["Собираем отчёт", "{args.text}"]],
  table: [{ selected: false, status: ["В работе", "Выполнен", "Отменён"] }, ["<TableBody>\n          <TableRow>", '<TableBody>\n          <TableRow data-state={args.selected ? "selected" : undefined}>'], ["В работе", "{args.status}"]],
  "toggle-group": [{ type: ["single", "multiple"] }, ['type="single" variant="outline" defaultValue="revenue"', '{...(args.type === "single" ? { type: "single" as const, defaultValue: "revenue" } : { type: "multiple" as const, defaultValue: ["revenue"] })}']],
  textarea: [{}, ["<Textarea", '<Textarea className="field-sizing-fixed"']],
  trace: [{ status: ["running", "pending", "error"] }, ['status="running"', 'status={args.status}']],
  typography: [{ fontSize: [30, 18, 24, 36, 48], fontWeight: [600, 400, 500, 700], text: "Отчёт по продажам" }, ['<h1 ', '<h1 style={{ fontSize: args.fontSize, fontWeight: args.fontWeight, lineHeight: 1.2 }} '], ["Отчёт по продажам", "{args.text}"]],
};

export function playground(slug: string, original: string): Playground {
  let template = specimens[slug] ?? original;
  const [custom, ...changes] = recipes[slug] ?? [{}];
  const fields: Fields = {};
  for (const [before, after] of changes) {
    if (!template.includes(before)) throw Error(slug + " example no longer contains " + before);
    template = template.replace(before, after);
  }

  // Read JSX only at build time. Existing attributes are replaced in place, including spreads
  // and expressions with nested braces. The same template drives Vite and the copy button.
  const source = ts.createSourceFile(slug + ".tsx", template, ts.ScriptTarget.Latest, true);
  const edits: { start: number; end: number; text: string }[] = [];
  const targets = bindings[slug] ?? {};
  const missing = new Set(Object.keys(targets));
  function visit(node: ts.Node) {
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) {
      const tag = node.tagName.getText();
      if (Object.hasOwn(targets, tag)) {
        missing.delete(tag);
        let insert = "";
        for (const [prop, options] of Object.entries(targets[tag])) {
          const key = prop === "aria-invalid" ? "invalid" : prop;
          fields[key] = options;
          const text = prop + "={args." + key + "}";
          const attr = node.attributes.properties.find((a) => ts.isJsxAttribute(a) && a.name.getText() === prop);
          if (attr) edits.push({ start: attr.getStart(), end: attr.end, text });
          else insert += " " + text;
        }
        if (insert) edits.push({ start: node.tagName.end, end: node.tagName.end, text: insert });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  if (missing.size) throw Error(slug + " missing playground tags: " + [...missing]);
  for (const { start, end, text } of edits.sort((a, b) => b.start - a.start)) {
    template = template.slice(0, start) + text + template.slice(end);
  }
  Object.assign(fields, custom);
  if (!Object.keys(fields).length) throw Error("Missing controls for " + slug);
  return { fields, template };
}

// Namespace the few static IDs so labels still address their own instance in comparison mode.
export function compilePlayground(slug: string, original: string) {
  const { template } = playground(slug, original);
  const ids = [...template.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  return template.replace("function Example()", "function Example({args, prefix})")
    .replace("<Toaster ", "<Toaster id={prefix} ")
    .replace(/toast\.success\(([^\n]+)\)(?=\}|;)/, 'toast.success($1, { toasterId: prefix })')
    .replace(/(htmlFor|id)="([^"]+)"/g, '$1={prefix + "$2"}')
    .replace(/(htmlFor|id)=\{args.inputId\}/g, '$1={prefix + args.inputId}')
    .replace(/aria-describedby=\{([^}]+)\}/g, (_, expr: string) => {
      const value = expr.replace(/"([^"]+)"/g, (raw, list: string) =>
        list.split(" ").every((id) => ids.includes(id))
          ? list.split(" ").map((id) => 'prefix + "' + id + '"').join(' + " " + ') : raw);
      return "aria-describedby={" + value + "}";
    });
}
