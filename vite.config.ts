import { defineConfig } from "vite";
import path from "path";
import tailwindcss from "./node_modules/@tailwindcss/vite/dist/index.mjs"
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  
  resolve: {
    alias: {
      src: path.resolve( "src"),
      "@components": path.resolve( 'src/components'),
      '@': path.resolve(__dirname, 'src'),
      '~': path.resolve(__dirname, './')
    },
  },
});
