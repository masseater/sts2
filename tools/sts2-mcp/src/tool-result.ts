import type { CallToolResult } from "@modelcontextprotocol/server";
import { Effect, Schema } from "effect";

const encodeJson = Schema.encodeEffect(Schema.fromJsonString(Schema.Unknown));

export const text = (value: string): CallToolResult => ({
  content: [{ type: "text", text: value }],
});

export const failure = (value: string): CallToolResult => ({ ...text(value), isError: true });

export const json = (value: Readonly<Record<string, unknown>>): Effect.Effect<CallToolResult> =>
  encodeJson(value).pipe(
    Effect.map((encoded) => ({ ...text(encoded), structuredContent: { ...value } })),
    Effect.orDie,
  );
