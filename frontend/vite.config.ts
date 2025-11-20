import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";

export default defineConfig({
  root: path.resolve(__dirname),
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:5175",
      "/vault": "http://localhost:5175"
    }
  },
  build: {
    outDir: "../dist/client"
  }
});

