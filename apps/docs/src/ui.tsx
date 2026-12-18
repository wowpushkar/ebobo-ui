import { useState, type ReactNode } from "react";
import { Check, Copy, ChevronDown, Link, FileText } from "@ebobo/ui/icons";
import {
  Button,
  CodeBlock,
  CodeBlockContent,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  cn,
} from "@ebobo/ui";

export function useCopy() {
  const [copied, setCopied] = useState("");
  const [error, setError] = useState(false);
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(""), 1700);
    } catch {
      setError(true);
      setTimeout(() => setError(false), 2500);
    }
  }
  return { copy, copied, error };
}

export function CopyPage({ markdown }: { markdown: string }) {
  const { copy, copied, error } = useCopy();
  return (
    <div className="flex items-center rounded-lg bg-muted/75">
      <Button
        size="sm"
        variant="ghost"
        aria-label="Скопировать страницу"
        className="h-7 rounded-r-none px-2 text-xs"
        onClick={() => copy(markdown)}
      >
        {copied ? <Check /> : <Copy />}
        <span className="hidden sm:inline">{copied ? "Скопировано" : "Копировать"}</span>
      </Button>
      <div className="h-3.5 border-l" />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="icon-xs" variant="ghost" aria-label="Варианты копирования">
            <ChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => copy(markdown)}>
            <FileText />
            Скопировать Markdown
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => copy(location.href)}>
            <Link />
            Скопировать ссылку
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {error && (
        <span role="alert" className="absolute mt-16 rounded-lg border bg-background p-2 text-xs">
          Нет доступа к буферу обмена
        </span>
      )}
    </div>
  );
}

export function CopyCode({ value }: { value: string }) {
  const { copy, copied, error } = useCopy();
  return (
    <Button
      size="icon-sm"
      variant="ghost"
      aria-label={copied ? "Скопировано" : "Скопировать код"}
      title="Скопировать код"
      onClick={() => copy(value)}
    >
      {copied ? <Check /> : <Copy />}
      {error && (
        <span
          role="alert"
          className="absolute right-0 top-full rounded-lg border bg-background p-2 text-xs"
        >
          Нет доступа к буферу обмена
        </span>
      )}
    </Button>
  );
}

export function Code({
  children,
  language = "tsx",
  className,
}: {
  children: string;
  language?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative min-w-0", className)}>
      <CodeBlock className="rounded-xl border-none bg-muted/65">
        <CodeBlockContent
          language={language}
          wrap={language === "text"}
          className="pr-12 text-[13px] leading-6"
        >
          {children}
        </CodeBlockContent>
      </CodeBlock>
      <div className="absolute right-2 top-2 rounded-md bg-muted">
        <CopyCode value={children} />
      </div>
    </div>
  );
}

export function Heading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 className="doc-heading" id={id}>
      <a href={"#" + id}>{children}</a>
    </h2>
  );
}

export function InlineText({ children }: { children: string }) {
  return children.split("`").map((part, i) =>
    i % 2 ? (
      <code key={i} className="rounded bg-muted px-1 text-[.86em]">
        {part}
      </code>
    ) : (
      part
    ),
  );
}
