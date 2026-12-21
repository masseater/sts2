import { defineConfig } from "vite-plus";

export default defineConfig({
  run: {
    tasks: {
      start: { command: "node bin/sts2-mcp.ts", cache: false },
      verify: { command: [], dependsOn: ["generate-csharp:check"] },
      "generate-csharp": "node bin/generate-csharp.ts",
      "generate-csharp:check": "node bin/generate-csharp.ts --check",
    },
  },
});
