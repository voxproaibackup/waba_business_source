import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/",
  esbuild: {
    logOverride: { "this-is-undefined-in-esm": "silent" },
  },
  server: {
    host: "0.0.0.0",
    port: 81,
    strictPort: false,
    hmr: false,
    // hmr: {
    //   protocol: 'ws',
    //   host: '192.168.1.150',
    //   port: 81,
    //   clientPort: 81,
    //   overlay: false,  // FIXED: Disable overlay to prevent reload loops
    //   timeout: 30000   // FIXED: Increase timeout to prevent premature reconnects
    // },
    // CORS configuration - Allow cross-origin requests from other apps
    cors: {
      origin: "*", // Allow all origins in development
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "X-Tenant-ID"],
      credentials: true,
    },
    // Optimized cache headers for development
    headers: {
      "Cache-Control": "no-cache",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers":
        "Content-Type, Authorization, X-Tenant-ID",
    },
    watch: {
      usePolling: false, // FIXED: Disable polling, use native file watching
      ignored: ["**/node_modules/**", "**/.git/**", "**/dist/**"],
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    minify: "terser",
    rollupOptions: {
      output: {
        // Force new filenames on every build to bust browser cache
        entryFileNames: `assets/[name]-[hash]-${Date.now()}.js`,
        chunkFileNames: `assets/[name]-[hash]-${Date.now()}.js`,
        assetFileNames: `assets/[name]-[hash].[ext]`,
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          "antd-vendor": ["antd"],
          "redux-vendor": ["@reduxjs/toolkit", "react-redux"],
          "router-vendor": ["react-router-dom"],
          vendor: ["axios", "lodash", "styled-components"],
        },
      },
    },
    chunkSizeWarningLimit: 800,
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-router-dom",
      "antd",
      "styled-components",
      "@reduxjs/toolkit",
      "react-redux",
      "axios",
    ],
    exclude: ["@emoji-mart/data"],
  },
});
