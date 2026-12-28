import { csharp, generates } from "@r_masseater/schema-bindings";

import {
  Action,
  ActionResult,
  BRIDGE_BASE_PORT,
  GameState,
  JOIN_CLIENT_ID_BASE,
} from "#/protocol/index.ts";

/**
 * @hime5 sts2-mcp.generate-csharp-command.command
 * @internal
 */
export const command = generates("generate-csharp", [
  csharp({
    output: new URL(
      "../../../apps/sts2-mods/mods/AgentBridge/AgentBridgeCode/Protocol.g.cs",
      import.meta.url,
    ),
    namespace: "AgentBridge.Protocol",
    json: "SystemTextJson",
    types: { GameState, Action, ActionResult },
    constants: { Ports: { Base: BRIDGE_BASE_PORT, JoinClientIdBase: JOIN_CLIENT_ID_BASE } },
  }),
]);
