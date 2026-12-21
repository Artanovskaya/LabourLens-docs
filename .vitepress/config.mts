import { defineConfig } from "vitepress";
import docsConfig from "../docs/.vitepress/config.mts";

export default defineConfig({
  ...docsConfig,
  srcDir: "docs",
  outDir: "docs/.vitepress/dist",
  cacheDir: "docs/.vitepress/cache",
});
