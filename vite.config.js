import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages serves this repo from /portfolio/. Change to "/" on a custom domain.
  base: "/portfolio/",
  plugins: [react()],
});
