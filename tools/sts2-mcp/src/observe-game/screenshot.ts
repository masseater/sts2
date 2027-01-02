import type { CallToolResult } from "@modelcontextprotocol/server";

/** @hime5 sts2-mcp.screenshot.png */
const PNG = "image/png";

export const png = (bytes: Uint8Array): CallToolResult => ({
  content: [
    { type: "image", data: globalThis.Buffer.from(bytes).toString("base64"), mimeType: PNG },
  ],
});
