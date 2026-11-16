// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://estudioforja.com.br",
  trailingSlash: "never",
  build: { format: "file", inlineStylesheets: "always" },
  compressHTML: true,
  devToolbar: { enabled: false },
});
