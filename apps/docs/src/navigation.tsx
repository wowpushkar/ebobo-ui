import { repo } from "./access";
import { href } from "./links";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Box, FileText, Menu, Moon, Search, SlidersHorizontal, Sun } from "@ebobo/ui/icons";
import {
  Button,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  Kbd,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
  useEboboTheme,
} from "@ebobo/ui";
import logo from "../../../assets/ebobo-ui-logo-compact.svg";
import { components, guides, index, latest, sections, type Page, type Section } from "./catalog";
import { Settings, type Appearance } from "./appearance";

function Logo() {
  return (
    <a href={href("/")} className="brand">
      <img src={logo} width={32} height={32} alt="" className="dark:invert" />
      Ebobo UI
    </a>
  );
}

export function Sidebar({ page, onClose }: { page: Page; onClose?: () => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = ref.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !link) return;
    if (page === index) nav.scrollTop = 0;
    else if (
      link.offsetTop - nav.scrollTop > nav.clientHeight - 80 ||
      link.offsetTop - nav.scrollTop < 40
    ) {
      nav.scrollTop = link.offsetTop - nav.clientHeight / 2;
    }
  }, [page]);
  return (
    <nav className="doc-nav" ref={ref} aria-label="Документация">
      {[sections, components].map((group) => (
        <div key={group[0].slug}>
          <p>{group === sections ? "Разделы" : "Компоненты"}</p>
          <ul>
            {group.map((item) => (
              <li key={item.slug}>
                <a href={href(item.path)} onClick={onClose} aria-current={page === item ? "page" : undefined}>
                  {item.title}
                  {latest.includes(item) && <span className="new-dot" aria-label="Новое" />}
                </a>
              </li>
            ))}
            {group === sections && (
              <li>
                <a href={href("/gradient/")}>Генератор градиентов <ArrowUpRight size={14} /></a>
                <a href={repo}>GitHub <ArrowUpRight size={14} /></a>
                <a href="https://denpushkar.ru/">Денис Пушкарь <ArrowUpRight size={14} /></a>
                <a href={href("/meridian.html")} target="_blank" rel="noopener">
                  Меридиан <ArrowUpRight size={14} />
                </a>
              </li>
            )}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function SearchDialog({ navigate }: { navigate: (page: Page) => void }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (
        (event.code === "KeyK" && (event.metaKey || event.ctrlKey)) ||
        (event.key === "/" &&
          !event.ctrlKey &&
          !event.metaKey &&
          !(event.target as Element).closest("input,textarea,select,[contenteditable]"))
      ) {
        event.preventDefault();
        setOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const normalize = (s: string) => s.toLowerCase().replace(/[\s-]/g, "");
  return (
    <>
      <button
        className="search-trigger"
        aria-label="Поиск по документации"
        onClick={() => setOpen(true)}
      >
        <Search size={16} />
        <span>Поиск по документации</span>
        <Kbd>{navigator.platform.includes("Mac") ? "⌘ K" : "Ctrl K"}</Kbd>
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="top-[18%] translate-y-0 gap-0 overflow-hidden p-0"
          showCloseButton={false}
        >
          <DialogTitle className="sr-only">Поиск по документации</DialogTitle>
          <DialogDescription className="sr-only">
            Выбери страницу стрелками и нажми Enter
          </DialogDescription>
          <Command
            label="Поиск"
            filter={(value, search, keywords) => {
              const q = normalize(search);
              const title = normalize(value);
              return title === q
                ? 1
                : title.startsWith(q)
                  ? 0.9
                  : title.includes(q)
                    ? 0.7
                    : normalize(keywords?.join(" ") ?? "").includes(q)
                      ? 0.4
                      : 0;
            }}
          >
            <CommandInput autoFocus placeholder="Найти компонент или раздел…" />
            <CommandList className="max-h-[min(55dvh,420px)]">
              <CommandEmpty>Ничего не найдено</CommandEmpty>
              {[sections, components].map((group) => (
                <CommandGroup
                  heading={group === sections ? "Разделы" : "Компоненты"}
                  key={group[0].slug}
                >
                  {group.map((item) => (
                    <CommandItem
                      key={item.slug}
                      value={item.title}
                      keywords={[item.description, item.slug]}
                      onSelect={() => {
                        setOpen(false);
                        navigate(item);
                      }}
                    >
                      {group === components ? <Box /> : <FileText />}
                      {item.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function Header({
  page,
  appearance,
  navigate,
}: {
  page: Page;
  appearance: Appearance;
  navigate: (page: Page) => void;
}) {
  const [open, setOpen] = useState(false);
  const dark = useEboboTheme() === "dark";
  return (
    <header className="site-header">
      <div className="topbar">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button aria-label="Открыть меню" className="menu-trigger" variant="ghost" size="icon-sm">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="max-w-72 gap-0 px-5 pt-5">
            <SheetTitle>
              <Logo />
            </SheetTitle>
            <SheetDescription className="sr-only">Документация и компоненты</SheetDescription>
            <Sidebar page={page} onClose={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <Logo />
        <a className="author-link" href="https://denpushkar.ru/">Денис Пушкарь <ArrowUpRight size={13} /></a>
        <nav className="top-links" aria-label="Основная навигация">
          {[index, ...guides.slice(1)].map((item) => (
            <a
              key={item.slug}
              href={href(item.path)}
              aria-current={
                item === page || (item === index && components.includes(page)) ? "page" : undefined
              }
            >
              {item.title}
            </a>
          ))}
        </nav>
        <div className="top-actions">
          <SearchDialog navigate={navigate} />
          <a className="github-link" href={repo} target="_blank" rel="noopener">GitHub <ArrowUpRight size={14} /></a>
          <span className="mx-1.5 hidden h-4 border-l sm:block" />
          <Button
            size="icon-sm"
            variant="ghost"
            title={dark ? "Светлый режим" : "Тёмный режим"}
            aria-label={dark ? "Светлый режим" : "Тёмный режим"}
            onClick={() => appearance.update({
              modes: { ...appearance.settings.modes, [appearance.settings.palette]: dark ? "light" : "dark" },
            })}
          >
            {dark ? <Sun /> : <Moon />}
          </Button>
          <Popover>
            <PopoverTrigger asChild>
              <Button size="sm" aria-label="Настроить внешний вид" className="max-sm:size-8">
                <SlidersHorizontal />
                <span className="hidden sm:inline">Настроить</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent
              align="end"
              className="max-h-[var(--radix-popover-content-available-height)] w-[min(324px,94vw)] overflow-auto p-4"
            >
              <Settings appearance={appearance} />
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
}

function Meridian() {
  return (
    <a className="meridian" href={href("/meridian.html")} target="_blank" rel="noopener">
      <span className="flex items-center justify-between font-semibold tracking-tight">
        Меридиан
        <ArrowUpRight size={17} />
      </span>
      <span className="mt-1 block text-[13px] leading-5 text-muted-foreground">
        Дашборд на Ebobo UI
      </span>
      <div className="miniature" aria-hidden>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-medium">Выручка</span>
          <span className="rounded-full border px-1.5 text-[8px] font-medium">+12,4%</span>
        </div>
        <div className="text-lg font-semibold tracking-tight tabular-nums">692 180 ₽</div>
        <svg viewBox="0 0 200 68" fill="none" className="mt-1 w-full">
          <defs>
            <linearGradient id="sales" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".16" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 10H200M0 28H200M0 46H200M0 64H200"
            stroke="currentColor"
            strokeOpacity=".09"
            strokeDasharray="3 3"
          />
          <path
            d="M0 51 9 44 17 47 26 33 37 37 49 23 62 32 70 30 80 46 92 37 103 41 116 25 128 29 141 17 151 22 161 11 171 17 184 9 192 12 200 4V68H0Z"
            fill="url(#sales)"
          />
          <path
            d="M0 51 9 44 17 47 26 33 37 37 49 23 62 32 70 30 80 46 92 37 103 41 116 25 128 29 141 17 151 22 161 11 171 17 184 9 192 12 200 4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </a>
  );
}

export function Contents({ headings }: { headings: Section[] }) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const active = bottom
        ? headings.at(-1)
        : headings
            .filter(
              (h) => (document.getElementById(h.id)?.getBoundingClientRect().top ?? Infinity) < 120,
            )
            .at(-1);
      setCurrent(active?.id ?? headings[0]?.id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [headings]);
  return (
    <aside className="right-rail">
      <nav aria-label="На странице">
        <p>На странице</p>
        {headings.map((h) => (
          <a key={h.id} href={"#" + h.id} aria-current={current === h.id ? "location" : undefined}>
            {h.title}
          </a>
        ))}
      </nav>
      <Meridian />
    </aside>
  );
}
