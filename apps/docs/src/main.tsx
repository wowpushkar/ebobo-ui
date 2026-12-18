import { useEffect, useLayoutEffect, useState, type MouseEvent } from "react";
import { createRoot } from "react-dom/client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button, EboboProvider } from "@ebobo/ui";
import examples from "virtual:examples";
import { components, index, guides, pageMarkdown, pages, type Page } from "./catalog";
import { useAppearance, fontFamily, providerCode } from "./appearance";
import { Header, Sidebar, Contents } from "./navigation";
import { Catalog, ComponentPage, componentSections, Guide } from "./pages";
import { CopyPage, InlineText } from "./ui";
import "./style.css";

const order = [...guides, index, ...components];
function getPage() {
  const path = location.pathname.replace(/\/$/, "");
  return pages.find((p) => p.path === path) ?? index;
}

function Adjacent({
  page,
  next = false,
  compact = false,
}: {
  page?: Page;
  next?: boolean;
  compact?: boolean;
}) {
  if (!page) return null;
  const Icon = next ? ArrowRight : ArrowLeft;
  return (
    <Button
      variant="secondary"
      size={compact ? "icon-xs" : "sm"}
      className={compact ? "size-7 bg-muted/75" : ""}
      asChild
    >
      <a href={page.path} title={page.title} aria-label={(next ? "Далее, " : "Назад, ") + page.title}>
        {!next && <Icon />}
        {!compact && page.title}
        {next && <Icon />}
      </a>
    </Button>
  );
}

function App() {
  const [page, setPage] = useState(getPage);
  const appearance = useAppearance();
  const { theme, density, accent, radius, font } = appearance.settings;
  const example = examples[page.slug];
  const pos = order.indexOf(page);
  const prev = page === index ? undefined : order[pos - 1];
  const next = order[pos + 1];
  const guide =
    page.slug === "theming"
      ? {
          ...page,
          sections: page.sections.map((s) =>
            s.id === "provider" ? { ...s, code: providerCode(appearance) } : s,
          ),
        }
      : page;
  const headings = example ? componentSections(page, example) : page.sections;

  useEffect(() => {
    const update = () => setPage(getPage());
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);
  useLayoutEffect(() => {
    document.title = page.title + " · Ebobo UI";
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [page]);
  function navigate(target: Page) {
    if (location.pathname + location.hash !== target.path) history.pushState(null, "", target.path);
    setPage(target);
    window.scrollTo(0, 0);
  }
  function handleLink(event: MouseEvent) {
    if (
      event.defaultPrevented ||
      event.button ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link = (event.target as Element).closest("a");
    if (!link || link.target || link.origin !== location.origin || link.hash) return;
    const target = pages.find((p) => p.path === link.pathname);
    if (target) {
      event.preventDefault();
      navigate(target);
    }
  }
  return (
    <EboboProvider
      theme={theme}
      density={density}
      radius={radius}
      accent={accent}
      fontFamily={fontFamily(font)}
    >
      <div onClick={handleLink}>
        <a href="#main" className="skip-link">
          К содержанию
        </a>
        <Header page={page} appearance={appearance} navigate={navigate} />
        <div className="doc-layout">
          <aside className="left-rail">
            <Sidebar page={page} />
          </aside>
          <main id="main" key={page.slug}>
            <div className="doc-title">
              <h1>{page.title}</h1>
              <div className="page-tools">
                <CopyPage markdown={pageMarkdown(guide, example)} />
                <Adjacent page={prev} compact />
                <Adjacent page={next} next compact />
              </div>
            </div>
            <p className="doc-description">
              <InlineText>{page.description}</InlineText>
            </p>
            {page === index ? (
              <Catalog />
            ) : example ? (
              <ComponentPage page={page} example={example} />
            ) : (
              <Guide page={guide} appearance={appearance} />
            )}
            <footer className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t pt-6">
              <Adjacent page={prev} />
              <div className="ml-auto">
                <Adjacent page={next} next />
              </div>
            </footer>
          </main>
          <Contents headings={headings} />
        </div>
      </div>
    </EboboProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
