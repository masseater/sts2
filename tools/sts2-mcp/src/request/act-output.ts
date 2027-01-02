import { Schema } from "effect";

import { ActionResult, GameState } from "#/protocol/index.ts";

/** @hime5 sts2-mcp.act-output.act-output-schema */
const ActOutput = Schema.Struct({
  result: ActionResult,
  state: GameState.annotate({ description: "The state after the screen settled." }),
});

/** @hime5 sts2-mcp.act-output.act-output */
export const ACT_OUTPUT = ActOutput.pipe(Schema.toStandardSchemaV1, Schema.toStandardJSONSchemaV1);
