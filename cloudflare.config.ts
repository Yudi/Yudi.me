import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "yudi",
    compatibilityDate: "2026-09-23",
    compatibilityFlags: ["global_fetch_strictly_public"],
    observability: {
      enabled: true,
    },
  },
});
