/// <reference types="vitest/config" />
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import environment from "vite-plugin-environment";
import { configDefaults } from "vitest/config";
import { ASSET_HOST } from "./env/index.ts";

export default defineConfig({
  base: ASSET_HOST,
  resolve: {
    tsconfigPaths: true,
  },
  environments: {
    ssr: {
      build: {
        rolldownOptions: {
          input: "./server/app.ts",
        },
      },
    },
  },
  plugins: [
    !process.env["VITEST"] && reactRouter(),
    environment({
      // Environment variables to include in the bundle.
    }),
  ],
  test: {
    exclude: [...configDefaults.exclude, ".claude/worktrees/**"],
    mockReset: true,
    reporters: ["dot"],
    setupFiles: ["./test/setup.ts"],
  },
});
