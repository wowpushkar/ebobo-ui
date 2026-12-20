import { build } from "../../packages/ui/node_modules/vite/dist/node/index.js"
import { resolve } from "node:path"
import { mkdir, writeFile } from "node:fs/promises"
const root = import.meta.dirname
const out=resolve(root,"../../dist")
const modules=resolve(root,"../../packages/ui/node_modules")
const {output} = await build({
  configFile:false,root,logLevel:"error",
  resolve:{alias:Object.fromEntries(["react","react-dom","lucide-react"].map(name=>[name,resolve(modules,name)]))},
  build:{write:false,target:"es2022",cssCodeSplit:false,license:{fileName:"licenses.md"},
    rolldownOptions:{input:resolve(root,"app.jsx"),output:{codeSplitting:false}}}
})
const inline=part=>part.replaceAll("</script","<\\/script")
const body = output.find(o=>o.type==="chunk").code
const styles = output.find(o=>o.fileName.endsWith(".css")).source
const licenses = output.find(o=>o.fileName==="licenses.md").source
const page = `<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Подбор палитры · Ebobo UI</title><style>${styles}</style></head><body><div id="root"></div><script type="module">${inline(body)}</script><script type="text/plain" id="licenses">${inline(licenses)}</script></body></html>`
await mkdir(out,{recursive:true})
await writeFile(resolve(out,"gradient-palette.html"),page)
console.log("Built gradient-palette.html",page.length)
