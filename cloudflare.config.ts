// Yalnız statik dosya sunan Worker: `cf deploy public` ile yayınlanır.
import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "nil-harita",
    compatibilityDate: "2026-12-01",
    domains: ["harita.abdullahnil.com"],
  },
});
