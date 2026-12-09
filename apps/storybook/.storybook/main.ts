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
          { find: /^@ebobo\/ui\/styles\.css$/, replacement: source("../../../packages/ui/src/styles.css") },
          { find: /^@ebobo\/ui\/icons$/, replacement: source("../../../packages/ui/src/icons.ts") },
          { find: /^@ebobo\/ui$/, replacement: source("../../../packages/ui/src/index.ts") },
          { find: /^@ebobo\/tokens$/, replacement: source("../../../packages/tokens/src/index.ts") },
        ],
        dedupe: ["react", "react-dom"],
      },
    });
  },
};

export default config;
