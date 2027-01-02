import { Schema } from "effect";

/** @hime5 sts2-mcp.guest-outputs.guest-output-schema */
const GuestOutput = Schema.Struct({
  exitCode: Schema.Int,
  output: Schema.String.annotate({ description: "What the script printed." }),
});

/** @hime5 sts2-mcp.guest-outputs.started */
const Started = Schema.Struct({
  instance: Schema.Int,
  port: Schema.Int,
  scene: Schema.String,
});

/** @hime5 sts2-mcp.guest-outputs.start-output-schema */
const StartOutput = Schema.Struct({
  deployed: Schema.Boolean.annotate({
    description: "True when the mods were built again because the ref or mods differed.",
  }),
  instances: Schema.Array(Started),
  output: Schema.String,
});

/** @hime5 sts2-mcp.guest-outputs.guest-output */
export const GUEST_OUTPUT = GuestOutput.pipe(
  Schema.toStandardSchemaV1,
  Schema.toStandardJSONSchemaV1,
);

/** @hime5 sts2-mcp.guest-outputs.start-output */
export const START_OUTPUT = StartOutput.pipe(
  Schema.toStandardSchemaV1,
  Schema.toStandardJSONSchemaV1,
);
