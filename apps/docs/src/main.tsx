import { home } from "./access";
import { Home } from "./home";
import { href } from "./links";
import { lazy, Suspense, useEffect, useLayoutEffect, useState, type MouseEvent } from "react";
import { createRoot } from "react-dom/client";
import { ArrowLeft, ArrowRight } from "@ebobo/ui/icons";
import { Button, EboboProvider } from "@ebobo/ui";
import examples from "virtual:examples";
import { components, index, guides, pageMarkdown, pages, type Page } from "./catalog";
import { useAppearance, fontFamily, providerCode } from "./appearance";
import { Header, Sidebar, Contents } from "./navigation";
import { Catalog, ComponentPage, componentSections, Guide } from "./pages";
import { CopyPage, InlineText } from "./ui";
import "./style.css";

const IconBrowser = lazy(() => import("./icon-browser"));
const routes = [home, ...pages];
const order = [...guides, index, ...components];
function getPage() {
  const path = location.pathname.replace(/\/$/, "");
  return routes.find((p) => href(p.path).replace(/\/$/, "") === path) ?? home;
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
      <a href={href(page.path)} title={page.title} aria-label={(next ? "Далее, " : "Назад, ") + page.title}>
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
  const { palette, modes, density, accent, radius, font } = appearance.settings;
  const example = examples[page.slug];
  const isIcons = page.slug === "icons";
  const pos = order.indexOf(page);
  const prev = page === index ? undefined : order[pos - 1];
  const next = order[pos + 1];
  const guide: Page =
    page.slug === "theming"
      ? {
          ...page,
          sections: page.sections.map((s) =>
            s.id === "provider" ? { ...s, code: providerCode(appearance) } : s,
          ),
        }
      : import.meta.env.VITE_NPM_LIVE !== "true" && ["installation", "mcp"].includes(page.slug)
        ? { ...page, sections: page.sections.filter(({id}) => !["install", "codex", "json"].includes(id)) }
        : page;
  const headings = example ? componentSections(page, example) : guide.sections;

  useEffect(() => {
    const update = () => setPage(getPage());
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);
  useLayoutEffect(() => {
    document.title = page === home ? "Ebobo UI · Дизайн-система для React" : page.title + " · Ebobo UI";
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [page]);
  function navigate(target: Page) {
    if (location.pathname + location.hash !== href(target.path)) history.pushState(null, "", href(target.path));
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
    const target = routes.find((p) => href(p.path) === link.pathname);
    if (target) {
      event.preventDefault();
      navigate(target);
    }
  }
  return (
    <EboboProvider
      theme={{ name: palette, mode: modes[palette] }}
      density={density}
      radius={radius}
      accent={accent}
      mesh={appearance.settings.mesh}
      buttonGradient={appearance.settings.buttonGradient}
      fontFamily={fontFamily(font)}
      iconPack={appearance.settings.iconPack}
      iconStroke={appearance.settings.iconStroke}
    >
      <div onClick={handleLink}>
        <a href="#main" className="skip-link">
          К содержанию
        </a>
        <Header page={page} appearance={appearance} navigate={navigate} />
        {page === home ? <Home appearance={appearance} /> : (
        <div className={isIcons ? "doc-layout icon-layout" : "doc-layout"}>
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
              {page.slug === "icon" && <> <a className="underline underline-offset-4" href={href("/docs/icons")}>Все иконки</a></>}
            </p>
            {page === index ? (
              <Catalog />
            ) : isIcons ? (
              <Suspense fallback={<p role="status" className="mt-8 text-sm">Загружаем каталог…</p>}>
                <IconBrowser />
              </Suspense>
            ) : example ? (
              <ComponentPage page={page} example={example} project={appearance.settings} />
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
          {!isIcons && <Contents headings={headings} />}
        </div>
        )}
      </div>
    </EboboProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
