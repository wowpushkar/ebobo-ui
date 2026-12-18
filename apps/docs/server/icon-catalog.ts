import { createRequire } from "node:module";
import type { IconPack } from "@ebobo/tokens";
import type { Plugin } from "vite";
import { normalize, packages, title, type Entry } from "../src/icon-data.ts";
import { categorize } from "./icon-categories.ts";
import { compareIcons } from "./icon-comparisons.ts";

const loadPackage = createRequire(import.meta.url);
type Metadata = { category?: string; tags: (string | number)[] };
type Chunk = { pack: IconPack; names: string[] };
const groupSize = 192;

function library(pack: IconPack) {
  const exports = loadPackage(packages[pack]);
  // Named compatibility exports refer to the same component (or Hugeicons node array).
  const aliases = new Map<unknown, string[]>();
  for (const [name, value] of Object.entries(exports)) {
    const group = aliases.get(value);
    if (group) group.push(name);
    else aliases.set(value, [name]);
  }
  let names: string[];
  if (pack === "hugeicons") {
    const { iconExists } = loadPackage("@hugeicons/core-free-icons/loader");
    names = Array.from(aliases.values(), (group) => {
      const name = group.find((n) => n.endsWith("Icon") && iconExists(n));
      if (!name) throw new Error("Missing Hugeicons export for " + group[0]);
      return name;
    });
  } else {
    names = Object.keys(exports.icons);
  }
  return names.map((name) => {
    const short = title({ pack, name });
    const tags = new Set(aliases.get(exports[name])?.map((alias) =>
      normalize(alias.replace(/^Lucide|^Icon(?=[A-Z])/, "").replace(/(FreeIcons|Icon)$/, ""))));
    tags.delete(normalize(short));
    return { name, short, aliases: Array.from(tags) };
  });
}

// Show familiar controls first, then the rest of each library in natural order.
const common = [
  "search", "home", "house", "user", "bell", "calendar", "settings", "star", "heart",
  "mail", "message", "camera", "image", "bookmark", "folder", "file", "download",
  "upload", "trash", "edit", "copy", "share", "link", "plus", "check", "menu",
];
const compare = new Intl.Collator("en", { numeric: true });
function priority(name: string) {
  const index = common.indexOf(name.toLowerCase().replace(/01$/, ""));
  return index < 0 ? common.length : index;
}

export function buildIndex() {
  const tabler: Record<string, Metadata> = loadPackage("@tabler/icons/icons.json");
  const lucide: Record<string, string[]> = loadPackage("lucide-static/tags.json");
  const byName = new Map(Object.entries(tabler).map(([key, data]) => [normalize(key), data]));
  const tags = new Map(Object.entries(lucide).map(([key, data]) => [normalize(key), data]));
  const chunks: Chunk[] = [];
  const entries: Entry[] = [];
  for (const pack of Object.keys(packages) as IconPack[]) {
    const icons = library(pack).sort((a, b) =>
      priority(a.short) - priority(b.short) || compare.compare(a.short, b.short));
    icons.forEach(({ name, short, aliases }, index) => {
      if (index % groupSize === 0) chunks.push({ pack, names: [] });
      const chunk = chunks.length - 1;
      chunks[chunk].names.push(name);
      const base = pack === "tabler" ? short.replace(/Filled$/, "") : short;
      const key = normalize(base);
      const plain = pack === "hugeicons" ? key.replace(/0\d$/, "") : key;
      const metadata = byName.get(key) ?? byName.get(plain);
      const words = pack === "tabler" ? metadata?.tags : tags.get(key) ?? tags.get(plain);
      const category = categorize(base, pack === "tabler" ? metadata?.category : undefined,
        words?.join(" ") ?? metadata?.category?.toLowerCase());
      const keywords = [...new Set([...aliases, ...(words ?? [])].map((word) => normalize(String(word))))].join(" ");
      entries.push({ pack, name, category, keywords, chunk });
    });
  }
  const comparisons = compareIcons(entries, loadPackage(packages.lucide),
    loadPackage(packages.tabler), loadPackage(packages.hugeicons));
  return { entries, chunks, comparisons };
}

// Only metadata is serialized. Vite resolves the previews as ordinary named npm
// imports, and can share the components already used by the documentation shell.
export function iconCatalog(): Plugin {
  const root = "virtual:icon-catalog";
  const prefix = root + "/";
  let catalog: ReturnType<typeof buildIndex> | undefined;
  return {
    name: "ebobo-icons",
    resolveId(id) {
      if (id === root || id.startsWith(prefix)) return "\0" + id;
    },
    load(id) {
      if (!id.startsWith("\0" + root)) return;
      const { entries, chunks, comparisons } = catalog ??= buildIndex();
      if (id === "\0" + root) {
        const loaders = chunks.map((_, i) => '() => import("' + prefix + i + '")');
        return "export const entries = " + JSON.stringify(entries) +
          ";\nexport const comparisons = " + JSON.stringify(comparisons) +
          ";\nexport const loaders = [" + loaders.join(",") + "];";
      }
      const { pack, names } = chunks[Number(id.slice(prefix.length + 1))];
      return "export { " + names.join(",") + ' } from "' + packages[pack] + '";';
    },
  };
}
