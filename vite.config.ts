import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@mdx-js/rollup";
import remarkGfm from "remark-gfm";

const localCore = process.env.PEERBOTS_CORE_LOCAL;

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? "/",
  plugins: [
    {
      enforce: "pre",
      ...mdx({
        remarkPlugins: [remarkGfm],
        providerImportSource: "@mdx-js/react",
      }),
    },
    react(),
    tailwindcss(),
  ],
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: localCore
      ? {
          "@peerbots/core/charts": path.resolve(localCore, "src/charts/index.ts"),
          "@peerbots/core/papers": path.resolve(localCore, "src/papers/index.ts"),
          "@peerbots/core/theme": path.resolve(localCore, "src/styles/theme.css"),
          "@peerbots/core/styles": path.resolve(localCore, "src/index.css"),
          "@peerbots/core": path.resolve(localCore, "src/index.ts"),
        }
      : undefined,
  },
});
