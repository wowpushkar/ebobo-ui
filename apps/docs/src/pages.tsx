import { repo, archive } from "./access";
import { href } from "./links";
import { useState } from "react";
import { Preview } from "./playground";
import { ArrowDown, Check, CodeXml } from "@ebobo/ui/icons";
import {
  Button,
  type ThemeSettings,
  useIconSettings,
  NativeSelect,
  NativeSelectOption,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@ebobo/ui";
import { colors, controlHeights, font, iconPacks, radii, spacing } from "@ebobo/tokens";
import { components, index, latest, type Page, type Example, type Section, type Part } from "./catalog";
import { Code, Heading, useCopy } from "./ui";
import { Sandbox, type Appearance } from "./appearance";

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
              <div className="h-14 border-b" style={{ backgroundColor: variable, backgroundImage: name === "primary" ? "var(--ebobo-primary-image, none)" : undefined }} />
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
    ...(example.parts.length ? [{ id: "props", title: "Свойства" }] : []),
  ];
}

export function ComponentPage({ page, example, project }: { page: Page; example: Example; project: ThemeSettings }) {
  return (
    <>
      <Preview slug={page.slug} example={example} project={project} />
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
      {example.parts.length > 0 && <Props parts={example.parts} />}
    </>
  );
}
