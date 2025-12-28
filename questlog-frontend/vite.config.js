import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isTest = mode === "test" || !!process.env.VITEST;
  return {
    plugins: [
      vue(),
      tailwindcss(),
      // vue devtools causes issues under Vitest; disable during tests
      ...(isTest ? [] : [vueDevTools()]),
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: {
      proxy: {
        "/api": "http://localhost:3001",
      },
    },
    // Vitest config
    test: {
      environment: "jsdom",
      globals: true,
    },
  };
});
