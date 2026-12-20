import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  // Include the virtual client entry and lazy Markdown dependencies on cold starts.
  optimizeDeps: {
    entries: ["app/root.tsx", "app/routes/*.tsx", "app/components/markdown/*.tsx"],
    include: ["react-dom/client", "react-router/dom"],
  },
  resolve: {
    tsconfigPaths: true,
  },
});
