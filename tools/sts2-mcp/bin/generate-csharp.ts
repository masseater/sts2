import { enableCompileCache } from "node:module";

enableCompileCache();

const { runGenerateCsharp } = await import("#/generate-csharp/index.ts");

runGenerateCsharp();
