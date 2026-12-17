import { defineConfig } from "cf/config";

// Only files, no code. Two redirect rules on the jatinkumar.dev domain in Cloudflare send
// cv.jatinkumar.dev to /cv, and every other www or cv address to the same page here.
export default defineConfig({
  accountId: "16a3f923e905d6a0e1f7b289d1311519",
  worker: {
    name: "jatinkumar-dev",
    compatibilityDate: "2026-10-08",
    workersDev: false,
    previewUrls: false,
    domains: ["jatinkumar.dev", "www.jatinkumar.dev", "cv.jatinkumar.dev"],
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
});
