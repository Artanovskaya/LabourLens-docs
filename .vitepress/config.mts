import { defineConfig } from "vitepress";
import docsConfig from "../docs/.vitepress/config.mts";

export default defineConfig({
  ...docsConfig,
  srcDir: "docs",
});
