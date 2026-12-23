import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true, host: "127.0.0.1", proxy: { "/todos": "http://127.0.0.1:4000" } },
  preview: { port: 5173, strictPort: true, host: "127.0.0.1", proxy: { "/todos": "http://127.0.0.1:4000" } },
  test: { environment: "jsdom" }
});
