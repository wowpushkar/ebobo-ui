import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";

const source = (relativePath: string) => fileURLToPath(new URL(relativePath, import.meta.url));

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-mcp"],
  features: { componentsManifest: true },
  async viteFinal(config) {
    return mergeConfig(config, {
      resolve: {
        alias: [
          { find: /^@pushkar\/ui\/styles\.css$/, replacement: source("../../../packages/ui/src/styles.css") },
          { find: /^@pushkar\/ui$/, replacement: source("../../../packages/ui/src/index.ts") },
          { find: /^@pushkar\/tokens$/, replacement: source("../../../packages/tokens/src/index.ts") },
        ],
        dedupe: ["react", "react-dom"],
      },
    });
  },
};

export default config;
