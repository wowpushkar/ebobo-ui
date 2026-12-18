import { Readable } from "node:stream";
import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import type { ViteDevServer } from "vite";
import { tokens } from "@ebobo/tokens";
import { pages, components, pageMarkdown, type Examples } from "../src/catalog.ts";
import pkg from "../package.json" with { type: "json" };

const annotations = { readOnlyHint: true, openWorldHint: false };
const text = (value: string, isError = false) => ({
  content: [{ type: "text" as const, text: value }],
  isError,
});
const normalize = (value: string) => value.toLowerCase().replace(/[\s_-]/g, "");

export function mountMcp(server: ViteDevServer, examples: () => Examples) {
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
  const handler = createMcpHandler(() => {
    const mcp = new McpServer({ name: "ebobo-ui", version: pkg.version });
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
  });
  server.httpServer?.once("close", () => void handler.close());
  server.middlewares.use("/mcp", async (req, res, next) => {
    const { host, origin } = req.headers;
    if (
      !host ||
      !/^(127\.0\.0\.1|localhost):6006$/.test(host) ||
      (origin && origin !== "http://" + host)
    ) {
      res.writeHead(403).end();
      return;
    }
    const controller = new AbortController();
    res.once("close", () => controller.abort());
    try {
      const request = new Request("http://" + host + "/mcp", {
        method: req.method,
        headers: new Headers(req.headers as Record<string, string>),
        signal: controller.signal,
        ...(req.method === "POST"
          ? { duplex: "half", body: Readable.toWeb(req) as ReadableStream }
          : {}),
      });
      const response = await handler.fetch(request);
      res.writeHead(response.status, Object.fromEntries(response.headers));
      if (response.body)
        Readable.fromWeb(response.body as import("node:stream/web").ReadableStream).pipe(res);
      else res.end();
    } catch (error) {
      next(error);
    }
  });
}
