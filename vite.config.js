import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) {
            return undefined;
          }
          if (
            id.includes("react") ||
            id.includes("react-dom") ||
            id.includes("react-router-dom")
          ) {
            return "react-vendor";
          }
          if (id.includes("firebase")) {
            return "firebase-vendor";
          }
          if (id.includes("bootstrap")) {
            return "bootstrap-vendor";
          }
          return "vendor";
        },
      },
    },
  },

  resolve: {
    alias: {
      "@assets": "/src/assets", // Adjust the path to match your project structure
      "@services": "/src/assets/images/services", // Adjust the path accordingly
      "@components": "/src/components", // Add more aliases as needed
    },
  },
});
