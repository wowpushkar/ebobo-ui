import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";
import { readExamples, exampleDir } from "./server/examples.ts";
import { mountMcp } from "./server/mcp.ts";
import { pages, type Examples } from "./src/catalog.ts";

function catalog(): Plugin {
  const virtual = "\0virtual:examples";
  const demo = resolve(import.meta.dirname, "../dashboard/dist/ebobo-dashboard.html");
  let examples: Examples | undefined;
  const getExamples = () => (examples ??= readExamples());
  return {
    name: "ebobo-catalog",
    resolveId(id) {
      if (id === "virtual:examples") return virtual;
    },
    load(id) {
      if (id === virtual) return "export default " + JSON.stringify(getExamples());
    },
    configureServer(server) {
      mountMcp(server, getExamples);
      server.middlewares.use("/meridian.html", (_, res) => {
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(readFileSync(demo));
      });
    },
    handleHotUpdate({ file, server }) {
      if (!file.startsWith(exampleDir) && !file.includes("/packages/ui/src/")) return;
      examples = undefined;
      const module = server.moduleGraph.getModuleById(virtual);
      if (module) server.moduleGraph.invalidateModule(module);
      server.ws.send({ type: "full-reload" });
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "meridian.html", source: readFileSync(demo) });
      this.emitFile({
        type: "asset",
        fileName: "THIRD_PARTY_NOTICES.txt",
        source: readFileSync("../../THIRD_PARTY_NOTICES.txt"),
      });
    },
    // Real entry points for static hosts with no SPA rewrite rule.
    async writeBundle({ dir }, bundle) {
      const html = bundle["index.html"];
      if (!dir || html?.type !== "asset") return;
      const { mkdir, writeFile } = await import("node:fs/promises");
      await Promise.all(
        pages.map(async (page) => {
          const directory = resolve(dir, "." + page.path);
          await mkdir(directory, { recursive: true });
          await writeFile(resolve(directory, "index.html"), html.source);
        }),
      );
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), catalog()],
  server: { host: "127.0.0.1", port: 6006, strictPort: true },
  build: { license: { fileName: "licenses.md" } },
});
