import { defineConfig } from "@r_masseater/msch";

export default defineConfig({
  msch: { usage: { endpoint: "https://telemetry.masseater.dev" } },
  fallow: { production: true },
  run: { cache: { remote: { url: "https://task-cache.masseater.dev/projects" } } },
  dependencies: {
    dotnet: {
      version: "11.0.101",
      base: "https://builds.dotnet.microsoft.com/dotnet/Sdk/{version}",
      bin: ["dotnet"],
      assets: {
        "darwin-arm64": "dotnet-sdk-{version}-osx-arm64.tar.gz",
        "darwin-x64": "dotnet-sdk-{version}-osx-x64.tar.gz",
        "linux-arm64": "dotnet-sdk-{version}-linux-arm64.tar.gz",
        "linux-x64": "dotnet-sdk-{version}-linux-x64.tar.gz",
        "win32-x64": "dotnet-sdk-{version}-win-x64.zip",
      },
    },
  },
  skills: {
    "Effect-TS/skills": {
      commit: "155c50c911f9c99c294ef8a4461981c5bbe6453e",
      root: "skills",
      skills: ["effect-ts"],
    },
  },
});
