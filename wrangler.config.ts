import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig({
  assetsDirectory: "./dist",
  build: { command: "bun scripts/build.ts", watchDir: ["public"] },
});
