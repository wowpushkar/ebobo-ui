import type { IconPack } from "@ebobo/tokens";

export type Entry = {
  pack: IconPack;
  name: string;
  category: string;
  keywords: string;
  chunk: number;
};

export const packages = {
  lucide: "lucide-react",
  tabler: "@tabler/icons-react",
  hugeicons: "@hugeicons/core-free-icons",
} as const;

export function title({ name, pack }: Pick<Entry, "pack" | "name">) {
  if (pack === "tabler") return name.slice(4);
  if (pack === "hugeicons") return name.replace(/Icon$/, "");
  return name;
}

export function filled(icon: Pick<Entry, "pack" | "name">) {
  return icon.pack === "tabler" && icon.name.endsWith("Filled");
}

export function normalize(value: string) {
  return value.toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9]/g, "");
}

export function snippet(icon: Pick<Entry, "pack" | "name">, size: number, stroke: number) {
  const { pack, name } = icon;
  const source = packages[pack];
  const attrs = 'size={' + size + '}';
  const end = ' aria-hidden="true" />';
  if (pack === "hugeicons") {
    const symbol = name === "HugeiconsIcon" ? "HugeiconsIcon as HugeiconsLogo" : name;
    return 'import { HugeiconsIcon } from "@hugeicons/react";\n' +
      'import { ' + symbol + ' } from "' + source + '";\n\n' +
      '<HugeiconsIcon icon={' + (name === "HugeiconsIcon" ? "HugeiconsLogo" : name) +
      '} ' + attrs + ' strokeWidth={' + stroke + '}' + end;
  }
  const weight = filled(icon) ? "" : " " + (pack === "tabler" ? "stroke" : "strokeWidth") + "={" + stroke + "}";
  return 'import { ' + name + ' } from "' + source + '";\n\n<' + name + ' ' + attrs + weight + end;
}
