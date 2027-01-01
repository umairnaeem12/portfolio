import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Relative, so the same build works on the custom domain and under github.io/portfolio/.
  base: "./",
  plugins: [react()],
});
