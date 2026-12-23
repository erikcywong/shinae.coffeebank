import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

const source = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  root: source("./src"),
  publicDir: source("./public"),
  build: {
    outDir: source("./docs"),
    emptyOutDir: true,
    target: "es2022",
  },
  server: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 4174,
    strictPort: true,
  },
});
