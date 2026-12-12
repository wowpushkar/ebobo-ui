import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    license: { fileName: "licenses.md" },
    // Embed grammars for the report preview in the same file as the dashboard.
    rolldownOptions: { output: { codeSplitting: false } },
  },
});
