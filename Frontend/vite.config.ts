import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://mockmate-r9co.onrender.com",
        changeOrigin: true,
      },
      // "/peerjs": {
      //   target: "http://localhost:5000",
      //   changeOrigin: true,
      //   ws: true,
      // },
    },
  },

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
