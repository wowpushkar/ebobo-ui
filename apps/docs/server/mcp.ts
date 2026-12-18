import { Readable } from "node:stream";
import { createMcpHandler } from "@modelcontextprotocol/server";
import type { ViteDevServer } from "vite";
import type { Examples } from "../src/catalog.ts";
import { createCatalogServer } from "./tools.ts";

export function mountMcp(server: ViteDevServer, examples: () => Examples) {
  const handler = createMcpHandler(() => createCatalogServer(examples));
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
