import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  accountId: "16a3f923e905d6a0e1f7b289d1311519",
  worker: {
    name: "jatinkumar-dev",
    compatibilityDate: "2026-10-08",
    entrypoint: "src/worker.js",
    // A temporary address for checking the site before the domain moves here.
    workersDev: true,
    observability: { enabled: true },
    domains: ["jatinkumar.dev", "www.jatinkumar.dev", "cv.jatinkumar.dev"],
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
      runWorkerFirst: ["/"],
    },
    env: { ASSETS: bindings.assets() },
  },
});
