import { existsSync } from "node:fs";
import { archive, website } from "./src/access.ts";
import { readFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";
import { readExamples, exampleDir } from "./server/examples.ts";
import { playground, compilePlayground } from "./server/playgrounds.ts";
import { iconCatalog } from "./server/icon-catalog.ts";
import { mountMcp } from "./server/mcp.ts";
import { pages, type Examples } from "./src/catalog.ts";

function catalog(): Plugin {
  const virtual = "\0virtual:examples";
  const controls = "\0virtual:playgrounds";
  const demo = resolve(import.meta.dirname, "../dashboard/dist/ebobo-dashboard.html");
  let examples: Examples | undefined;
  const getExamples = () => (examples ??= readExamples());
  return {
    name: "ebobo-catalog",
    enforce: "pre",
    transform(source, id) {
      if (id.startsWith(exampleDir + "/") && id.endsWith(".tsx?play")) {
        return compilePlayground(basename(id, ".tsx?play"), source);
      }
    },
    resolveId(id) {
      if (id === "virtual:playgrounds") return controls;
      if (id === "virtual:examples") return virtual;
    },
    load(id) {
      if (id === controls) {
        const entries = Object.entries(getExamples()).map(([slug, example]) => {
          const { fields, template } = playground(slug, example.code);
          return [slug, { fields, template: template.replaceAll("@ebobo/ui", "ebobo-ui") }];
        });
        return "export default " + JSON.stringify(Object.fromEntries(entries));
      }
      if (id === virtual) return "export default " + JSON.stringify(getExamples());
    },
    configureServer(server) {
      mountMcp(server, getExamples);
      server.middlewares.use("/LICENSE.txt", (_, res) => res.end(readFileSync("../../LICENSE")));
      server.middlewares.use("/THIRD_PARTY_NOTICES.txt", (_, res) => res.end(readFileSync("../../THIRD_PARTY_NOTICES.txt")));
      server.middlewares.use("/" + archive, (_, res, next) => {
        const path = resolve(import.meta.dirname, "../../dist/public", archive);
        if (!existsSync(path)) return next();
        res.setHeader("Content-Type", "application/gzip");
        res.end(readFileSync(path));
      });
      server.middlewares.use("/meridian.html", (_, res) => {
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(readFileSync(demo));
      });
    },
    handleHotUpdate({ file, server }) {
      if (!file.startsWith(exampleDir) && !file.includes("/packages/ui/src/")) return;
      examples = undefined;
      for (const id of [virtual, controls]) {
        const module = server.moduleGraph.getModuleById(id);
        if (module) server.moduleGraph.invalidateModule(module);
      }
      server.ws.send({ type: "full-reload" });
    },
    generateBundle() {
      const download = resolve(import.meta.dirname, "../../dist/public", archive);
      if (existsSync(download)) this.emitFile({ type: "asset", fileName: archive, source: readFileSync(download) });
      this.emitFile({ type: "asset", fileName: "LICENSE.txt", source: readFileSync("../../LICENSE") });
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
          const escape = (s: string) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
          const doc = html.source.toString()
            .replace(/<title>.*?<\/title>/, "<title>" + escape(page.title) + " · Ebobo UI</title>")
            .replace(/<meta name="description"[^>]+>/, '<meta name="description" content="' + escape(page.description) + '" />')
            .replace('href="' + website + '/"', 'href="' + website + page.path + '/"');
          await writeFile(resolve(directory, "index.html"), doc);
        }),
      );
    },
  };
}

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/ebobo-ui/" : "/",
  plugins: [tailwindcss(), catalog(), iconCatalog()],
  server: { host: "127.0.0.1", port: 6006, strictPort: true },
  build: {
    license: { fileName: "licenses.md" },
    rolldownOptions: {
      input: {
        index: resolve(import.meta.dirname, "index.html"),
        gradient: resolve(import.meta.dirname, "gradient/index.html"),
      },
    },
  },
}));
