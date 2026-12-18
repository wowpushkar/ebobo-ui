import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { tokens } from "@ebobo/tokens";
import { pages, components, pageMarkdown, type Examples } from "../src/catalog.ts";
import { version } from "../src/access.ts";

const annotations = { readOnlyHint: true, openWorldHint: false };
const text = (value: string, isError = false) => ({
  content: [{ type: "text" as const, text: value }],
  isError,
});
const normalize = (value: string) => value.toLowerCase().replace(/[\s_-]/g, "");

export function createCatalogServer(examples: () => Examples) {
  function show(id: string, sourceOnly = false) {
    const [base] = id.split("--");
    const search = normalize(
      base.startsWith("компоненты-") ? base.slice(base.lastIndexOf("-") + 1) : base,
    );
    const entry =
      pages.find((p) => [p.slug, p.path, p.title].some((label) => normalize(label) === search)) ??
      components.find((p) => examples()[p.slug].parts.some((part) => normalize(part.name) === search));
    if (!entry) return text("Страница не найдена. Получи список через docs-list.", true);
    const example = examples()[entry.slug];
    if (sourceOnly && example) return text(example.code);
    const values = entry.slug === "tokens" ? "\n\n" + JSON.stringify(tokens, null, 2) : "";
    return text(pageMarkdown(entry, example) + values);
  }
  const mcp = new McpServer({ name: "ebobo-ui", version });
  mcp.registerTool(
    "docs-list",
    {
      description: "List Ebobo UI component IDs and guides. Use docs-show for API and examples.",
      inputSchema: z.object({ withStoryIds: z.boolean().optional(), query: z.string().optional() }),
      annotations,
    },
    ({ withStoryIds, query }) => {
      const result = pages.filter(
        (p) => !query || normalize(p.title + p.description).includes(normalize(query)),
      );
      return text(
        result
          .map((p) => {
            const story =
              withStoryIds && components.includes(p) ? " · storyId=" + p.slug + "--example" : "";
            return `${p.title} · id=${p.slug}${story} · ${p.path}`;
          })
          .join("\n") || "Нет совпадений",
      );
    },
  );
  mcp.registerTool(
    "docs-show",
    {
      description:
        "Return an Ebobo UI page with imports, TSX, props and types by component name or id.",
      inputSchema: z.object({ id: z.string() }),
      annotations,
    },
    ({ id }) => show(id),
  );
  mcp.registerTool(
    "docs-show-story",
    {
      description: "Return the runnable TSX example for a storyId from docs-list.",
      inputSchema: z.object({ storyId: z.string() }),
      annotations,
    },
    ({ storyId }) => show(storyId, true),
  );
  return mcp;
}
