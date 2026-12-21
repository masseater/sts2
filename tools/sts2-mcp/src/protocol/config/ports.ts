/** @hime5 sts2-mcp.protocol.ports.bridge-base-port */
export const BRIDGE_BASE_PORT = 47_100;

/** @hime5 sts2-mcp.protocol.ports.join-client-id-base */
export const JOIN_CLIENT_ID_BASE = 999;

export const bridgePort = (instance: number): number => BRIDGE_BASE_PORT + instance;
