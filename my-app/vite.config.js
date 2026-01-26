import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),

    // 📶 PWA for Offline Support
    VitePWA({
      registerType: "autoUpdate",

      // Cache all static assets (JS, CSS, images)
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,jpg,jpeg,svg,webp}"],
      },

      includeAssets: [
        "favicon.ico",
        "icon-192.png",
        "icon-512.png",
      ],

      manifest: {
        name: "Farmer Aushadhi App",
        short_name: "Aushadhi",
        description: "Agrochemical guidance for farmers (Offline Ready)",
        theme_color: "#2f8f46",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "/",

        icons: [
          {
            src: "/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});
