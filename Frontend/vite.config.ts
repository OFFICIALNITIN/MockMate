import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import mkcert from "vite-plugin-mkcert";

export default defineConfig({
  plugins: [react(), mkcert()],
  // server: {
  //   host: true,
  //   proxy: {
  //     "/api": {
  //       target: "https://mockmate-r9co.onrender.com",
  //       changeOrigin: true,
  //     },
  //   },
  // },

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
