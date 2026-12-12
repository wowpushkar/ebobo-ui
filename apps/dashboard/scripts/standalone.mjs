import { readFile, writeFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const [directory, filename = "ebobo-dashboard.html", extraLicense] = process.argv.slice(2);
const output = directory ? pathToFileURL(resolve(directory) + sep) : new URL("../dist/", import.meta.url);
let html = await readFile(new URL("index.html", output), "utf8");
const script = html.match(/<script\b[^>]*type="module"[^>]*src="([^"]+)"[^>]*><\/script>/);
const styles = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)];

if (!script || styles.length === 0 || html.includes('rel="modulepreload"')) {
  throw new Error("Expected one entry bundle with local styles.");
}

const bundle = await readFile(new URL(script[1], output), "utf8");
html = html.replace(script[0], () => '<script type="module">\n' + bundle.replace(/<\/script/gi, "<\\/script") + "\n</script>");
for (const [link, href] of styles) {
  const css = await readFile(new URL(href, output), "utf8");
  html = html.replace(link, () => "<style>\n" + css + "\n</style>");
}

const licenseFiles = extraLicense ? ["licenses.md", extraLicense] : ["licenses.md"];
const licenses = (await Promise.all(licenseFiles.map((name) => readFile(new URL(name, output), "utf8")))).join("\n\n");
const notices = licenses.replace(/<\/script/gi, "<\\/script");
html = html.replace("</body>", () => `  <script type="text/plain" id="third-party-licenses">\n${notices}\n</script>\n</body>`);

await writeFile(new URL(filename, output), html);
