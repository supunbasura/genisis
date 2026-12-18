import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
  ...defineCloudflareConfig({}),
  // `npm run build` runs the OpenNext build, so OpenNext must call plain
  // `next build` through a different script to avoid calling itself.
  buildCommand: "npm run build:next",
};
