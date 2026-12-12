import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    emptyOutDir: false,
    rollupOptions: {
      input: { styles: fileURLToPath(new URL("./src/styles.css", import.meta.url)) },
      output: { assetFileNames: "[name][extname]" },
    },
  },
});
