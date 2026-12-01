import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    ...(isSsrBuild
      ? {}
      : {
          rollupOptions: {
            output: {
              manualChunks(id) {
                if (!/[\\/]node_modules[\\/]/.test(id)) return;
                if (
                  /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(
                    id,
                  )
                ) {
                  return "react-vendor";
                }
                if (/[\\/]node_modules[\\/]zod[\\/]/.test(id)) {
                  return "validation-vendor";
                }
                if (/[\\/]node_modules[\\/]@radix-ui[\\/]/.test(id)) {
                  return "ui-vendor";
                }
                if (/[\\/]node_modules[\\/]lucide-react[\\/]/.test(id)) {
                  return "icons-vendor";
                }
                return "vendor";
              },
            },
          },
        }),
  },
}));
