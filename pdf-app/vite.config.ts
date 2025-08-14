import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/pdf": {
        target: "https://www.w3.org",
        changeOrigin: true,
        rewrite: (path) =>
          path.replace(
            /^\/api\/pdf/,
            "/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
          ),
      },
    },
  },
});