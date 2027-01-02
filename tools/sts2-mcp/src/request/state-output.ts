import { Schema } from "effect";

import { GameState } from "#/protocol/index.ts";

/** @hime5 sts2-mcp.state-output.state-output */
export const STATE_OUTPUT = GameState.pipe(
  Schema.toStandardSchemaV1,
  Schema.toStandardJSONSchemaV1,
);
