import { defineConfig } from "vite"
export default defineConfig({
  root: "frontend",
  build: { manifest: true, outDir: "../dist/min", emptyOutDir: true },
})
