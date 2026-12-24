import { defineConfig, normalizePath } from "vite";
import { readFileSync } from "node:fs";
import { resolve } from "path";

/**
 * html-partials: replaces <!-- @include name --> in index.html with
 * the contents of src/partials/name.html, in dev and at build time.
 * Used to keep the desktop and mobile nav links in one place.
 */
function htmlPartials(partialsDir) {
  const dir = normalizePath(partialsDir);

  return {
    name: "html-partials",

    // Replace <!-- @include name --> with the content of partials/name.html
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return html.replace(/<!--\s*@include\s+([\w-]+)\s*-->/g, (_, name) =>
          readFileSync(resolve(partialsDir, `${name}.html`), "utf-8"),
        );
      },
    },

    // Reload the page in dev when a partial changes
    handleHotUpdate({ file, server }) {
      if (file.startsWith(dir)) {
        server.ws.send({ type: "full-reload" });
      }
    },
  };
}

export default defineConfig({
  base: "/room-homepage/",
  resolve: {
    alias: {
      "@styles": resolve(__dirname, "src/styles"),
      "@assets": resolve(__dirname, "src/assets"),
      "@js": resolve(__dirname, "src/js"),
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [resolve(__dirname, "src/styles")],
      },
    },
  },
  plugins: [htmlPartials(resolve(__dirname, "src/partials"))],
});
