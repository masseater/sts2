# sts2-mcp

This workspace is an MCP through which agents operate and observe Slay the Spire 2 inside the VM, via the AgentBridge mod.

Its purpose is for Claude to play its own mod inside the game and check it. Write the bridge from zero, and only read existing projects such as STS2-Agent and STS2MCP for reference, never import their mods.

- `src/protocol/` holds the types that this MCP and the AgentBridge mod share, written in Effect Schema. The `generate-csharp` task writes the C# types of AgentBridge from them to `apps/sts2-mods/mods/AgentBridge/AgentBridgeCode/Protocol.g.cs`; edit the types, not that file, and `verify` fails while it is stale.
