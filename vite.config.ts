import { repositoryConfig } from "@r_masseater/msch/config";
import { defineConfig } from "vite-plus";

/** @hime5 sts2-repository.vite-config.built */
const built = await repositoryConfig({
  root: import.meta.dirname,
  usage: { endpoint: "https://telemetry.masseater.dev" },
  fallow: {
    production: true,
    typeAware: {
      apiEntryPoints: ["vite.config.ts"],
    },
  },
  run: {
    remoteCache: "https://task-cache.masseater.dev/projects/sts2",
  },
  tools: {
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
});

export default defineConfig({
  ...built,
  skills: {
    "Effect-TS/skills": {
      commit: "155c50c911f9c99c294ef8a4461981c5bbe6453e",
      root: "skills",
      skills: ["effect-ts"],
    },
  },
});
