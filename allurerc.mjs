import { defineConfig } from "allure";

export default defineConfig({
  name: "LabourLens Community Docs Quality Gate",
  output: "./allure-report",
  plugins: {
    awesome: {
      options: {
        singleFile: false,
        reportName: "LabourLens Community Docs — Allure 3 Gate",
      },
    },
  },
});
