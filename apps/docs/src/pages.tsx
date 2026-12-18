import { repo, archive } from "./access";
import { href } from "./links";
import { useState, lazy, Suspense, type ComponentType, type ComponentProps } from "react";
import { ArrowDown, Check, ChevronDown, ChevronUp, CodeXml, RotateCcw } from "@ebobo/ui/icons";
import {
  Button,
  CodeBlock,
  CodeBlockContent,
  IconProvider,
  type IconPack,
  useIconSettings,
  Input,
  Label,
  NativeSelect,
  NativeSelectOption,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  cn,
} from "@ebobo/ui";
import { colors, controlHeights, font, iconPacks, radii, spacing } from "@ebobo/tokens";
import { components, index, latest, type Page, type Example, type Section, type Part } from "./catalog";
import { Code, CopyCode, Heading, useCopy } from "./ui";
import { Sandbox, type Appearance } from "./appearance";

const demos = import.meta.glob<{ default: ComponentType }>("./examples/*.tsx");
const renderers = Object.fromEntries(
  components.map(({ slug }) => [slug, lazy(demos["./examples/" + slug + ".tsx"])]),
);

function CatalogGrid({ items }: { items: Page[] }) {
  return (
    <ul className="catalog-grid">
      {items.map((item) => (
        <li key={item.slug}>
          <a href={href(item.path)}>
            {item.title}
            {items === components && latest.includes(item) && (
              <span className="new-dot" aria-label="Новое" />
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Catalog() {
  return (
    <>
      <Heading id="new">Новое</Heading>
      <CatalogGrid items={latest} />
      <Heading id="all">Все компоненты</Heading>
      <CatalogGrid items={components} />
    </>
  );
}

function TokenSamples({ id }: { id: string }) {
  const { copied, copy, error } = useCopy();
  const { iconPack, iconStroke } = useIconSettings();
  if (id === "icons")
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-xl border p-4">
        <CodeXml size={24} />
        <span>{iconPacks[iconPack]}</span>
        <code className="text-sm">--ebobo-icon-stroke: {iconStroke}</code>
      </div>
    );
  if (id === "colors")
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Object.keys(colors.light).map((name) => {
          const variable = "var(--" + name + ")";
          return (
            <button
              key={name}
              title={"Скопировать " + variable}
              onClick={() => copy(variable)}
              className="group min-w-0 overflow-hidden rounded-xl border text-left transition-shadow hover:shadow-sm"
            >
              <div className="h-14 border-b" style={{ background: variable }} />
              <span className="flex items-center justify-between gap-1 p-2.5 font-mono text-[11px] [overflow-wrap:anywhere]">
                {copied === variable ? (
                  <>
                    Скопировано <Check size={14} />
                  </>
                ) : (
                  "--" + name
                )}
              </span>
            </button>
          );
        })}
        {error && <span role="alert">Нет доступа к буферу обмена</span>}
      </div>
    );
  if (id === "typography")
    return (
      <>
        <code className="text-sm break-words">{font.family}</code>
        {Object.entries(font.size).map(([name, value]) => (
          <div key={name} className="flex flex-wrap items-baseline justify-between gap-2 border-b py-3">
            <span style={{ fontSize: value }}>Продажи за месяц</span>
            <code className="text-xs text-muted-foreground">
              {name} · {value}
            </code>
          </div>
        ))}
      </>
    );
  if (id === "layout")
    return (
      <>
        <p className="text-sm">
          Шаг отступов — {spacing}. Базовое скругление — {radii.base}.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {Object.entries(radii)
            .filter(([name]) => name !== "base")
            .map(([name, value]) => (
              <div
                key={name}
                className="grid size-16 place-content-center border bg-muted font-mono text-sm"
                style={{ borderRadius: value }}
              >
                {name}
              </div>
            ))}
        </div>
      </>
    );
  if (id === "sizes")
    return (
      <div className="flex flex-wrap items-end gap-3">
        {Object.entries(controlHeights).map(([key, height]) => (
          <div key={key} className="grid justify-items-center gap-2 text-xs">
            <Button style={{ height }}>{key}</Button>
            <code>{height}</code>
          </div>
        ))}
      </div>
    );
  return null;
}

export function Guide({ page, appearance }: { page: Page; appearance: Appearance }) {
  return page.sections.map((section) => (
    <section key={section.id}>
      <Heading id={section.id}>{section.title}</Heading>
      {section.text && <p className="mb-4 leading-7 text-pretty">{section.text}</p>}
      {page.slug === "installation" && section.id === "access" && (
        <div className="flex flex-wrap gap-4 text-sm underline underline-offset-4">
          <a href={repo}>GitHub</a>
          <a href={href("/LICENSE.txt")}>Лицензия MIT</a>
          <a href={href("/THIRD_PARTY_NOTICES.txt")}>Сторонние лицензии</a>
        </div>
      )}
      {section.id === "offline" && (
        <a className="mb-4 inline-block text-sm underline underline-offset-4" href={href("/docs/installation")}>Установка пакета</a>
      )}
      {section.id === "archive" && (
        <Button className="mb-4" variant="outline" asChild>
          <a download href={href("/" + archive)}><ArrowDown /> Скачать .tgz</a>
        </Button>
      )}
      {section.code && <Code language={section.language}>{section.code}</Code>}
      {page.slug === "theming" && section.id === "settings" && <Sandbox appearance={appearance} />}
      {page.slug === "tokens" && <TokenSamples id={section.id} />}
    </section>
  ));
}

function PackSelect({ value, onChange }: { value?: IconPack; onChange: (pack?: IconPack) => void }) {
  const { iconPack } = useIconSettings();
  return (
    <NativeSelect
      size="sm"
      value={value ?? ""}
      onChange={(e) => onChange((e.target.value || undefined) as IconPack | undefined)}
    >
      <NativeSelectOption value="">{iconPacks[iconPack]} (из проекта)</NativeSelectOption>
      {Object.entries(iconPacks).map(([id, title]) => (
        <NativeSelectOption value={id} key={id}>{title}</NativeSelectOption>
      ))}
    </NativeSelect>
  );
}

function Preview({ slug, example }: { slug: string; example: Example }) {
  const Demo = renderers[slug];
  const [pack, setPack] = useState<IconPack>();
  const hasIcons = example.imports.includes("ebobo-ui/icons") ||
    example.parts.some((part) => part.props.some((p) => p.name === "iconPack"));
  const code = pack
    ? 'import { IconProvider } from "ebobo-ui";\n' +
      example.code.replace("export default function Example()", "function Example()") +
      `\n\nexport default function Preview() {
  return (
    <IconProvider iconPack="${pack}">
      <Example />
    </IconProvider>
  );
}`
    : example.code;
  const [expanded, setExpanded] = useState(false);
  const [key, setKey] = useState(0);
  return (
    <section id="example" className="mt-7 rounded-2xl border">
      <div className="relative">
        {hasIcons && (
          <Label className="example-icon-pack absolute top-2.5 left-2.5">
            <span className="text-xs text-muted-foreground">Набор иконок</span>
            <PackSelect value={pack} onChange={setPack} />
          </Label>
        )}
        <div className="absolute top-2.5 right-2.5 z-10 flex gap-1 text-muted-foreground">
          <Button
            size="icon-sm"
            variant="ghost"
            title="Перезапустить пример"
            aria-label="Перезапустить пример"
            onClick={() => setKey(key + 1)}
          >
            <RotateCcw />
          </Button>
          <CopyCode value={code} />
        </div>
        <div className="stage" data-example={slug}>
          <Suspense fallback={<span className="text-sm text-muted-foreground">Загрузка…</span>}>
            <IconProvider iconPack={pack}><Demo key={key} /></IconProvider>
          </Suspense>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-b-2xl border-t bg-muted/60">
        <div
          id="example-code"
          className={expanded ? "max-h-[36rem] overflow-auto" : "h-28 overflow-hidden"}
          inert={!expanded}
        >
          <CodeBlock className="rounded-none border-0 !bg-transparent">
            <CodeBlockContent language="tsx" className="text-[13px] leading-6" lineNumbers>
              {code}
            </CodeBlockContent>
          </CodeBlock>
        </div>
        <div
          className={cn(
            "flex items-center justify-center p-3",
            !expanded &&
              "absolute inset-0 bg-linear-to-b from-transparent via-background/65 to-background/95",
          )}
        >
          <Button
            size="sm"
            variant="outline"
            aria-expanded={expanded}
            aria-controls="example-code"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? (
              <>
                <ChevronUp />
                Свернуть код
              </>
            ) : (
              <>
                <CodeXml />
                Показать код
              </>
            )}
          </Button>
        </div>
      </div>
    </section>
  );
}

const variants = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const;
const sizes = ["xs", "sm", "default", "lg", "icon-xs", "icon-sm", "icon", "icon-lg"] as const;

function ButtonPlayground() {
  const [size, setSize] = useState<(typeof sizes)[number]>("default");
  const [variant, setVariant] = useState<(typeof variants)[number]>("default");
  const [fill, setFill] = useState("inherit");
  const [text, setText] = useState("Сохранить");
  const [disabled, setDisabled] = useState(false);
  const [pack, setPack] = useState<IconPack>();
  const icon = size.startsWith("icon");
  const gradient = variant === "default" && fill !== "inherit" ? fill === "gradient" : undefined;
  const fillCode = gradient === undefined ? "" : gradient ? " gradient" : " gradient={false}";
  const props: ComponentProps<typeof Button> = { variant, size, disabled, gradient };
  const caption = text.trim() || "Сохранить";
  const code = [
    'import { Button } from "ebobo-ui";',
    icon && 'import { ArrowDown } from "ebobo-ui/icons";',
    "",
    "export default function Example() {",
    "  return (",
    `    <Button variant="${variant}" size="${size}"${fillCode}${disabled ? " disabled" : ""}${icon && pack ? ' iconPack="' + pack + '"' : ""}${icon ? " aria-label={" + JSON.stringify(caption) + "}" : ""}>`,
    "      " + (icon ? "<ArrowDown />" : "{" + JSON.stringify(caption) + "}"),
    "    </Button>",
    "  );",
    "}",
  ]
    .filter((line) => line !== false)
    .join("\n");
  return (
    <>
      <Heading id="playground">Конструктор</Heading>
      <div className="grid gap-4 rounded-2xl border p-4">
        <div className="grid min-h-28 place-items-center overflow-auto">
          <Button {...props} iconPack={pack} aria-label={icon ? caption : undefined}>
            {icon ? <ArrowDown /> : caption}
          </Button>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <Label className="grid grow gap-2">
            {icon ? "aria-label" : "Текст"}
            <Input className="w-full" value={text} onChange={(e) => setText(e.target.value)} />
          </Label>
          <Label className="grid gap-2">
            variant
            <NativeSelect
              value={variant}
              onChange={(e) => setVariant(e.target.value as typeof variant)}
            >
              {variants.map((v) => (
                <NativeSelectOption key={v}>{v}</NativeSelectOption>
              ))}
            </NativeSelect>
          </Label>
          <Label className="grid gap-2">
            size
            <NativeSelect value={size} onChange={(e) => setSize(e.target.value as typeof size)}>
              {sizes.map((v) => (
                <NativeSelectOption key={v}>{v}</NativeSelectOption>
              ))}
            </NativeSelect>
          </Label>
          {variant === "default" && (
            <Label className="grid gap-2">
              Заливка
              <NativeSelect value={fill} onChange={(e) => setFill(e.target.value)}>
                <NativeSelectOption value="inherit">Из проекта</NativeSelectOption>
                <NativeSelectOption value="solid">Сплошная</NativeSelectOption>
                <NativeSelectOption value="gradient">Градиент</NativeSelectOption>
              </NativeSelect>
            </Label>
          )}
          {icon && (
            <Label className="grid gap-2">
              Набор иконок (iconPack)
              <PackSelect value={pack} onChange={setPack} />
            </Label>
          )}
          <Label className="h-9">
            <Switch checked={disabled} onCheckedChange={setDisabled} />
            disabled
          </Label>
        </div>
        <Code>{code}</Code>
      </div>
    </>
  );
}

function Props({ parts }: { parts: Part[] }) {
  const [name, setName] = useState(parts[0].name);
  const part = parts.find((p) => p.name === name) ?? parts[0];
  return (
    <>
      <Heading id="props">Свойства</Heading>
      {parts.length > 1 && (
        <NativeSelect
          aria-label="Часть компонента"
          className="mb-4 max-w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
        >
          {parts.map((p) => (
            <NativeSelectOption key={p.name}>{p.name}</NativeSelectOption>
          ))}
        </NativeSelect>
      )}
      <div className="rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Свойство</TableHead>
              <TableHead>Тип</TableHead>
              <TableHead>По умолчанию</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {part.props.map((p) => (
              <TableRow key={p.name}>
                <TableCell className="align-top font-mono text-xs">
                  {p.name}
                  {p.required && (
                    <span title="Обязательное свойство" className="text-destructive">
                      *
                    </span>
                  )}
                </TableCell>
                <TableCell className="min-w-40 align-top font-mono text-xs leading-5 whitespace-normal text-muted-foreground [overflow-wrap:anywhere]">
                  {p.type}
                </TableCell>
                <TableCell className="align-top font-mono text-xs">{p.initial ?? "—"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <p className="mt-3 text-xs leading-5 text-muted-foreground">
        Основные свойства из типов Ebobo UI. Звёздочкой отмечены обязательные.
      </p>
    </>
  );
}

export function componentSections(page: Page, example: Example): Section[] {
  return [
    { id: "example", title: "Пример" },
    { id: "usage", title: "Использование" },
    ...(page.slug === "button" ? [{ id: "playground", title: "Конструктор" }] : []),
    ...(example.parts.length ? [{ id: "props", title: "Свойства" }] : []),
  ];
}

export function ComponentPage({ page, example }: { page: Page; example: Example }) {
  return (
    <>
      <Preview slug={page.slug} example={example} />
      <Heading id="usage">Использование</Heading>
      <p className="mb-4 leading-7">
        {page.slug === "typography"
          ? "Используй семантические элементы HTML и классы Tailwind. "
          : !example.parts.length
            ? "Собери этот пример из компонентов Ebobo UI. "
            : "Импортируй компоненты примера в свой проект. "}
        <a className="underline underline-offset-4" href={href("/docs/installation")}>
          Инструкция по установке
        </a>
      </p>
      {example.imports && <Code>{example.imports}</Code>}
      {page.slug === "button" && <ButtonPlayground />}
      {example.parts.length > 0 && <Props parts={example.parts} />}
    </>
  );
}
