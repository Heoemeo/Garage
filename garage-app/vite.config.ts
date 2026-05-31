import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite-konfiguration. Proxyn gör att anrop till /api och /uploads
// under utveckling skickas vidare till vår Node-server på port 4000.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:4000",
      "/uploads": "http://localhost:4000",
    },
  },
});
