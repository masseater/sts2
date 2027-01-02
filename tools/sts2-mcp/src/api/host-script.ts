import { Array as Arr, pipe } from "effect";

/** @hime5 sts2-mcp.host-script.utf16 */
const UTF16 = "utf16le";

/** @hime5 sts2-mcp.host-script.base64 */
const BASE64 = "base64";

export const encodePowerShell = (script: string): string =>
  globalThis.Buffer.from(script, UTF16).toString(BASE64);

export const withTextOutput = (script: string): string =>
  pipe(
    [
      "$ProgressPreference = 'SilentlyContinue'",
      "[Console]::OutputEncoding = [Text.Encoding]::UTF8",
      "& {",
      script,
      "} *>&1 | Out-String -Stream -Width 4096",
      "exit $LASTEXITCODE",
    ],
    Arr.join("\n"),
  );
