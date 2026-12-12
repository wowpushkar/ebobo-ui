import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-mcp"],
  features: { componentsManifest: true },
  typescript: { reactDocgen: "react-docgen-typescript" },
  staticDirs: [{ from: "../../../assets", to: "/assets/brand" }],
  async viteFinal(config) {
    return mergeConfig(config, {
      plugins: [tailwindcss()],
      build: { license: { fileName: "licenses.md" } },
      resolve: {
        alias: [{ find: /^@ebobo\/ui$/, replacement: fileURLToPath(new URL("../../../packages/ui/src/index.ts", import.meta.url)) }],
        dedupe: ["react", "react-dom"],
      },
    });
  },
};

export default config;
