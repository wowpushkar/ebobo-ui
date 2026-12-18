import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import examples from "virtual:examples";
import { createCatalogServer } from "./tools.ts";

if (process.argv[2] !== "mcp") {
  console.error("Usage: ebobo-ui mcp");
  process.exitCode = 1;
} else {
  await createCatalogServer(() => examples).connect(new StdioServerTransport());
}
