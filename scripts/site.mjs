import { cp, mkdir, rm, copyFile, readFile, writeFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import pkg from "../package.json" with { type: "json" };

const base = resolve(import.meta.dirname, "../dist");
const staging = resolve(base, "beget");
const site = resolve(staging, "ebobo-ui");
const archive = "ebobo-ui-" + pkg.version + ".tgz";
await rm(site, { recursive: true, force: true });
await mkdir(site, { recursive: true });
await cp(resolve(base, "../apps/docs/dist"), site, { recursive: true });
await copyFile(resolve(base, "public", archive), resolve(site, archive));
const entries = await readdir(site, { recursive: true, withFileTypes: true });
const checksums = [];
for (const entry of entries.filter((entry) => entry.isFile())) {
  const file = resolve(entry.parentPath, entry.name);
  const bytes = await readFile(file);
  if (file.endsWith(".html") && !file.endsWith("meridian.html") &&
      !bytes.toString().includes('src="/ebobo-ui/assets/')) throw Error("Invalid URL prefix in " + file);
  checksums.push(createHash("sha256").update(bytes).digest("hex") + "  " + file.slice(staging.length + 1));
}
await writeFile(resolve(base, "SHA256SUMS"), checksums.sort().join("\n") + "\n");
execFileSync("zip", ["-qr", "-FS", "../ebobo-ui-beget.zip", "ebobo-ui"], { cwd: staging });
console.log("Beget:", checksums.length, "files under /ebobo-ui/");
