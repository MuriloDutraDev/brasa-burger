import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Keep this Tailwind v4 project isolated from PostCSS configs in parent folders.
  css: {
    postcss: {
      plugins: [],
    },
  },
});
