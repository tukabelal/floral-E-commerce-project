import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The demo build sets VITE_BASE to the GitHub Pages sub-path and VITE_DEMO to
// switch the app onto its in-browser data, since Pages cannot run the API.
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
});
