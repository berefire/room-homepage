import { defineConfig } from "vite";
import { resolve } from "path";
import { BREAKPOINTS } from "./src/config/breakpoints.js";

const sassBreakpoints = Object.entries(BREAKPOINTS)
  .map(([name, value]) => `"${name}": ${value}`)
  .join(", ");

export default defineConfig({
  base: "/room-homepage/",
  resolve: {
    alias: {
      "@styles": resolve(__dirname, "src/styles"),
      "@assets": resolve(__dirname, "src/assets"),
      "@js": resolve(__dirname, "src/js")
    }
  },

   css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [resolve(__dirname, "src/styles")],
        additionalData: `$config-breakpoints: (${sassBreakpoints});\n`,
      },
    },
  },
});