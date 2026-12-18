import { href } from "./links";
import { useEffect, useMemo, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import type { TablerIcon } from "@tabler/icons-react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { iconPacks, icons, type IconPack } from "@ebobo/tokens";
import { Button, Input, NativeSelect, NativeSelectOption, Slider, useIconSettings } from "@ebobo/ui";
import { ArrowLeft, ArrowRight, Check, Copy, RotateCcw, Search, X } from "@ebobo/ui/icons";
import { comparisons, entries, loaders } from "virtual:icon-catalog";
import { filled, snippet, title, type Entry } from "./icon-data";
import { matchComparisons, ranker } from "./icon-search";
import "./icon-browser.css";

type Pack = "all" | IconPack;
type View = Pack | "compare";
const packs = { all: "Все", ...iconPacks };
const packIds = Object.keys(packs) as Pack[];
const pageSize = 72;
const comparisonSize = 12;
const triples = comparisons.map((ids) => ids.map((id) => entries[id]));
const format = new Intl.NumberFormat("ru", { useGrouping: true }).format;
const library = Object.fromEntries(packIds.map((pack) => [
  pack, pack === "all" ? entries : entries.filter((icon) => icon.pack === pack),
])) as Record<Pack, Entry[]>;

function matchesStyle(icon: Entry, style: string) {
  return !style || filled(icon) === (style === "filled");
}

function matchIcons(pack: Pack, style: string, category: string, query: string) {
  const score = ranker(query);
  const categories = new Map<string, number>();
  const matches: Entry[] = [];
  const ranks = new Map<Entry, number>();
  const positions = new Map<IconPack, number>();
  for (const icon of library[pack]) {
    if (!matchesStyle(icon, style)) continue;
    categories.set(icon.category, (categories.get(icon.category) ?? 0) + 1);
    if (category && category !== icon.category) continue;
    const rank = score(icon);
    if (rank < 0) continue;
    // In the combined view reserve a third of each page for each pack while it has results.
    const position = positions.get(icon.pack) ?? 0;
    positions.set(icon.pack, position + 1);
    ranks.set(icon, rank * entries.length + Math.floor(position / (pageSize / 3)));
    matches.push(icon);
  }
  matches.sort((a, b) => ranks.get(a)! - ranks.get(b)!);
  return {
    matches,
    categories: [...categories].sort(([a], [b]) => a.localeCompare(b, "ru")),
    solid: style === "filled" || (matches.length > 0 && matches.every(filled)),
  };
}

function Preview({ icon, value, size, stroke }: {
  icon: Entry; value: unknown; size: number; stroke: number;
}) {
  if (!value) return <span className="size-5 rounded bg-muted" />;
  if (icon.pack === "hugeicons") {
    return <HugeiconsIcon icon={value as IconSvgElement} size={size} strokeWidth={stroke} />;
  }
  if (icon.pack === "tabler") {
    const Glyph = value as TablerIcon;
    return <Glyph size={size} stroke={filled(icon) ? undefined : stroke} />;
  }
  const Glyph = value as LucideIcon;
  return <Glyph size={size} strokeWidth={stroke} />;
}

function usePreviews(visible: Entry[]) {
  const [modules, setModules] = useState(new Map<number, Record<string, unknown>>());
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let active = true;
    setError(false);
    const ids = new Set(visible.map((icon) => icon.chunk));
    Promise.all(Array.from(ids, async (id) => [id, await loaders[id]()] as const)).then(
      (loaded) => { if (active) setModules(new Map(loaded)); },
      () => { if (active) setError(true); },
    );
    return () => { active = false; };
  }, [visible, attempt]);
  return { modules, error, reload: () => retry((n) => n + 1) };
}

export default function IconBrowser() {
  const { iconStroke } = useIconSettings();
  const [pack, setPack] = useState<View>(() =>
    new URLSearchParams(location.search).get("view") === "compare" ? "compare" : "all");
  const comparing = pack === "compare";
  const [query, setQuery] = useState(() => new URLSearchParams(location.search).get("q") ?? "");
  const [category, setCategory] = useState("");
  const [style, setStyle] = useState("");
  const [size, setSize] = useState(24);
  const [weight, setWeight] = useState<number>();
  const [page, setPage] = useState(0);
  const [copied, setCopied] = useState<Entry>();
  const [manual, setManual] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const stroke = weight ?? iconStroke;
  const { matches, categories, solid } = useMemo(() => pack === "compare"
    ? matchComparisons(triples, category, query) : matchIcons(pack, style, category, query),
    [pack, style, category, query]);
  const limit = comparing ? comparisonSize : pageSize;
  const pages = Math.ceil(matches.length / limit);
  const start = page * limit;
  const rows = useMemo(() => matches.slice(start, start + limit), [matches, start, limit]);
  const visible = useMemo(() => rows.flat(), [rows]);
  const { modules, error, reload } = usePreviews(visible);
  const supportsFill = pack === "tabler" || pack === "all";

  useEffect(() => {
    const url = new URL(location.href);
    if (url.pathname.replace(/\/$/, "") !== href("/docs/icons").slice(0, -1)) return;
    if (comparing) url.searchParams.set("view", "compare");
    else url.searchParams.delete("view");
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    if (url.href !== location.href) history.replaceState(history.state, "", url);
  }, [comparing, query]);

  function changeLibrary(next: View, variant: string) {
    const nextStyle = next === "tabler" || next === "all" ? variant : "";
    setPack(next);
    setStyle(nextStyle);
    if (category && !(next === "compare"
      ? triples.some((row) => row.some((i) => i.category === category))
      : library[next].some((i) => i.category === category && matchesStyle(i, nextStyle)))) {
      setCategory("");
    }
    setPage(0);
  }
  function reset() {
    changeLibrary(comparing ? "compare" : "all", "");
    setQuery("");
    setCategory("");
    setSize(24);
    setWeight(undefined);
    setManual("");
  }
  function goTo(next: number) {
    setPage(next);
    results.current?.focus({ preventScroll: true });
    results.current?.scrollIntoView({ block: "start" });
  }
  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(undefined), 1800);
    return () => window.clearTimeout(id);
  }, [copied]);
  async function copy(icon: Entry) {
    const code = snippet(icon, size, stroke);
    setManual("");
    try {
      await navigator.clipboard.writeText(code);
      setCopied(icon);
    } catch {
      setCopied(undefined);
      setManual(code);
    }
  }

  function tile(icon: Entry) {
    return (
      <button type="button" key={icon.pack + icon.name} className="icon-tile"
        aria-label={"Скопировать код " + icon.name + " из " + packs[icon.pack]}
        title={icon.name + " · " + packs[icon.pack] + " · " + icon.category}
        data-copied={copied === icon || undefined} onClick={() => copy(icon)}>
        <span className="icon-action">{copied === icon ? <Check /> : <Copy />}</span>
        <span className="icon-preview" aria-hidden="true" style={{ height: Math.max(40, size + 8) }}>
          <Preview icon={icon} value={modules.get(icon.chunk)?.[icon.name]} size={size} stroke={stroke} />
        </span>
        <span className="icon-name">{comparing ? icon.name : title(icon)}</span>
        {pack === "all" && <span className="icon-pack-name">{packs[icon.pack]}</span>}
      </button>
    );
  }

  return (
    <section className="icon-browser" id="catalog" aria-label="Каталог иконок" data-comparing={comparing || undefined}>
      <div className="icon-packs" role="group" aria-label="Набор иконок и сравнение">
        {packIds.map((id) => (
          <button type="button" key={id} aria-pressed={id === pack} onClick={() => changeLibrary(id, style)}>
            {packs[id]} <span>{format(library[id].length)}</span>
          </button>
        ))}
        <button type="button" className="icon-compare-tab" aria-pressed={comparing}
          onClick={() => changeLibrary("compare", "")} title="Сравнить общие контурные иконки трёх наборов">
          Сравнение <span>{format(triples.length)}</span>
        </button>
      </div>
      <div className="icon-filters">
        <div className="icon-search relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input ref={search} aria-label="Поиск иконок" placeholder="Поиск по названию или тегу"
            className="px-9" value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} />
          {query && (
            <Button className="absolute top-1/2 right-1 -translate-y-1/2" variant="ghost" size="icon-xs"
              aria-label="Очистить поиск" onClick={() => { setQuery(""); setPage(0); search.current?.focus(); }}>
              <X />
            </Button>
          )}
        </div>
        <NativeSelect className="w-full min-w-0" aria-label="Категория" value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(0); }}>
          <NativeSelectOption value="">Все категории</NativeSelectOption>
          {categories.map(([name, count]) => (
            <NativeSelectOption key={name} value={name}>{name} · {format(count)}</NativeSelectOption>
          ))}
        </NativeSelect>
        {!comparing && <NativeSelect className="w-full min-w-0" aria-label="Стиль" value={supportsFill ? style : "outline"}
          disabled={!supportsFill} onChange={(e) => changeLibrary(pack, e.target.value)}>
          <NativeSelectOption value="">Все стили</NativeSelectOption>
          <NativeSelectOption value="outline">Контурные</NativeSelectOption>
          <NativeSelectOption value="filled">С заливкой</NativeSelectOption>
        </NativeSelect>}
      </div>
      <div className="icon-tuning">
        <div>
          <div className="icon-caption">Размер <output>{size} px</output></div>
          <Slider aria-label="Размер иконок" min={12} max={64} step={1} value={[size]}
            onValueChange={([v]) => setSize(v)} />
        </div>
        <div className={solid ? "text-muted-foreground" : undefined}>
          <div className="icon-caption">Толщина <output>{solid ? "—" : format(stroke)}</output></div>
          <Slider aria-label="Толщина линий" min={icons.minStroke} max={icons.maxStroke}
            step={icons.step} disabled={solid} value={[stroke]} onValueChange={([v]) => setWeight(v)} />
        </div>
        <Button size="sm" variant="ghost" onClick={reset} title="Сбросить настройки" aria-label="Сбросить настройки">
          <RotateCcw /> <span>Сбросить</span>
        </Button>
      </div>
      <div className="icon-results" ref={results} tabIndex={-1}>
        <span role="status">{matches.length > 0 && format(start + 1) + "–" + format(start + rows.length) + " из "}{format(matches.length)}</span>
        {comparing && <span>Только общие контурные иконки</span>}
        {solid && <span>У заливки нет контура</span>}
        {pages > 1 && (
          <div className="icon-pagination">
            <Button variant="outline" size="icon-sm" aria-label="Предыдущая страница" disabled={!page}
              onClick={() => goTo(page - 1)}><ArrowLeft /></Button>
            <NativeSelect size="sm" aria-label="Страница" value={page} onChange={(e) => goTo(Number(e.target.value))}>
              {Array.from({ length: pages }, (_, i) => (
                <NativeSelectOption key={i} value={i}>{i + 1} / {pages}</NativeSelectOption>
              ))}
            </NativeSelect>
            <Button variant="outline" size="icon-sm" aria-label="Следующая страница" disabled={page === pages - 1}
              onClick={() => goTo(page + 1)}><ArrowRight /></Button>
          </div>
        )}
      </div>
      {error ? (
        <div role="alert" className="icon-empty">
          Не удалось загрузить иконки.
          <Button size="sm" variant="outline" onClick={reload}>Повторить</Button>
        </div>
      ) : !visible.length ? (
        <div className="icon-empty">
          <Search size={30} />
          {comparing ? "Нет совпадений сразу в трёх наборах" : "Иконок по этому запросу нет"}
          {comparing && <Button size="sm" onClick={() => changeLibrary("all", "")}>Искать во всём каталоге</Button>}
          <Button size="sm" variant="outline" onClick={reset}>Сбросить фильтры</Button>
        </div>
      ) : (
        <div className={comparing ? "icon-comparisons" : "icon-grid"}>
          {comparing && (
            <div className="icon-columns">
              <span>{packs.lucide}</span><span>{packs.tabler}</span><span>{packs.hugeicons}</span>
            </div>
          )}
          {rows.map((row) => Array.isArray(row) ? (
            <div className="icon-trio" key={row[0].name} role="group" aria-label={row[0].name}>
              {row.map(tile)}
            </div>
          ) : tile(row))}
        </div>
      )}
      <div className="icon-feedback" role="status">
        {copied && <span><Check size={16} />Код {copied.name} скопирован</span>}
      </div>
      {manual && (
        <div className="icon-manual" role="alert">
          <div className="flex items-center justify-between gap-2">
            Скопируй код вручную
            <Button variant="ghost" size="icon-sm" aria-label="Закрыть" onClick={() => setManual("")}><X /></Button>
          </div>
          <textarea readOnly autoFocus aria-label="Код иконки" onFocus={(e) => e.target.select()} value={manual} />
        </div>
      )}
      {pages > 1 && (
        <div className="mt-5 flex items-center justify-center gap-3 text-sm">
          <Button variant="outline" size="sm" disabled={!page} onClick={() => goTo(page - 1)}><ArrowLeft /> Назад</Button>
          {page + 1} / {pages}
          <Button variant="outline" size="sm" disabled={page === pages - 1} onClick={() => goTo(page + 1)}>Далее <ArrowRight /></Button>
        </div>
      )}
      <p id="packages" className="mt-6 text-sm text-muted-foreground">
        Импорт из пакета сохраняет выбранный набор. Чтобы иконки менялись вместе с темой, используй{" "}
        <a className="underline underline-offset-4" href={href("/docs/components/icon")}>Icon</a>.
      </p>
    </section>
  );
}
