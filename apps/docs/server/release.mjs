import { chmod, copyFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { build } from "vite";
import { readExamples } from "./examples.ts";
import docs from "../package.json" with { type: "json" };
import ui from "../../../packages/ui/package.json" with { type: "json" };
import tokens from "../../../packages/tokens/package.json" with { type: "json" };

const root = resolve(import.meta.dirname, "../../..");
const out = resolve(root, "dist/npm");
const site = "https://denpushkar.ru/ebobo-ui/";
if (docs.version !== ui.version || tokens.version !== ui.version) throw Error("Version mismatch");

// The CLI and the local HTTP server share the same tools and generated examples.
await build({
  configFile: false,
  plugins: [{
    name: "release-examples",
    resolveId(id) { if (id === "virtual:examples") return "\0" + id; },
    load(id) {
      if (id === "\0virtual:examples") return "export default " + JSON.stringify(readExamples());
    },
  }],
  build: {
    target: "node22",
    outDir: out,
    emptyOutDir: true,
    lib: { entry: resolve(import.meta.dirname, "stdio.ts"), formats: ["es"], fileName: () => "cli.mjs" },
    rollupOptions: {
      external: [/^@modelcontextprotocol\//, "zod"],
      output: { banner: "#!/usr/bin/env node" },
    },
  },
});
await chmod(resolve(out, "cli.mjs"), 0o755);

// Copy only compiled files for existing sources. Ignore stale modules in local dist trees.
async function emit(from, to) {
  const file = resolve(out, to);
  await mkdir(dirname(file), { recursive: true });
  const source = await readFile(resolve(root, from), "utf8");
  await writeFile(file, source.replaceAll("@ebobo/tokens/styles.css", "../tokens/tokens.css")
    .replaceAll("@ebobo/tokens", "ebobo-ui/tokens").replaceAll("@ebobo/ui", "ebobo-ui"));
}
for (const src of await readdir(resolve(root, "packages/ui/src"), { recursive: true })) {
  if (!/\.tsx?$/.test(src) || src.endsWith(".d.ts")) continue;
  for (const ext of [".js", ".d.ts"]) {
    const file = "dist/" + src.replace(/\.tsx?$/, ext);
    await emit("packages/ui/" + file, file);
  }
}
await emit("packages/ui/dist/styles.css", "dist/styles.css");
await emit("packages/ui/src/tailwind.css", "src/tailwind.css");
for (const name of ["index.js", "index.d.ts", "tokens.css", "tokens.json"])
  await emit("packages/tokens/dist/" + name, "tokens/" + name);
for (const file of ["LICENSE", "THIRD_PARTY_NOTICES.txt", "README.md", "CHANGELOG.md"])
  await copyFile(resolve(root, file), resolve(out, file));

const { react, "react-dom": reactDom } = ui.peerDependencies;
const manifest = {
  name: "ebobo-ui", version: ui.version, type: "module",
  description: "Открытая дизайн-система Дениса Пушкаря для React и TypeScript. Конструктор компонентов, три темы, редактор mesh-градиента, иконки и MCP для Codex.",
  author: "Денис Пушкарь", license: "MIT", homepage: site,
  repository: { type: "git", url: "git+https://github.com/wowpushkar/ebobo-ui.git" },
  bugs: { url: "https://github.com/wowpushkar/ebobo-ui/issues" },
  keywords: ["react", "components", "design-system", "typescript", "mcp", "ebobo-ui"],
  publishConfig: { access: "public", registry: "https://registry.npmjs.org/" },
  files: ["dist", "tokens", "src/tailwind.css", "cli.mjs", "THIRD_PARTY_NOTICES.txt", "CHANGELOG.md"],
  bin: { "ebobo-ui": "cli.mjs" },
  types: "./dist/index.d.ts", main: "./dist/index.js",
  exports: {
    ...ui.exports,
    "./tokens": { types: "./tokens/index.d.ts", import: "./tokens/index.js" },
    "./tokens.css": "./tokens/tokens.css", "./tokens.json": "./tokens/tokens.json",
  },
  sideEffects: ui.sideEffects,
  peerDependencies: { react, "react-dom": reactDom },
  dependencies: {
    ...ui.dependencies,
    "@modelcontextprotocol/server": docs.devDependencies["@modelcontextprotocol/server"],
    zod: docs.devDependencies.zod,
  },
};
await writeFile(resolve(out, "package.json"), JSON.stringify(manifest, null, 2) + "\n");
