import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "craftsman-week6",
    compatibilityDate: "2026-11-27",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "vinext/server/fetch-handler",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/images/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
