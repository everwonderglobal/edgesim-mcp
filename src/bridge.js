import readline from "node:readline";

export const DEFAULT_MCP_URL = "https://edgesim.io/mcp";
export const MCP_PROTOCOL_VERSION = "2026-07-28";

/**
 * Sends a single JSON-RPC 2.0 request to the stateless EdgeSIM Streamable HTTP MCP endpoint.
 */
export async function forwardJsonRpc({
  endpoint = process.env.EDGESIM_MCP_URL || DEFAULT_MCP_URL,
  apiKey = process.env.EDGESIM_B2B_API_KEY || "",
  payload,
  fetchImpl = globalThis.fetch,
}) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "MCP-Protocol-Version": MCP_PROTOCOL_VERSION,
    "User-Agent": "@edgesim.io/mcp/1.0.0",
  };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const resp = await fetchImpl(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  if (resp.status === 202 || resp.status === 204) {
    return null;
  }

  const text = await resp.text();
  if (!resp.ok) {
    return {
      jsonrpc: "2.0",
      id: payload?.id ?? null,
      error: {
        code: -32000,
        message: `EdgeSIM MCP HTTP ${resp.status}: ${text.slice(0, 300)}`,
      },
    };
  }

  if (!text.trim()) return null;
  return JSON.parse(text);
}

/**
 * Starts the stdio <-> Streamable HTTP MCP bridge on stdin/stdout.
 */
export function startStdioBridge({
  endpoint = process.env.EDGESIM_MCP_URL || DEFAULT_MCP_URL,
  apiKey = process.env.EDGESIM_B2B_API_KEY || "",
  input = process.stdin,
  output = process.stdout,
  errorOut = process.stderr,
} = {}) {
  const rl = readline.createInterface({
    input,
    crlfDelay: Infinity,
  });

  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    let msg;
    try {
      msg = JSON.parse(trimmed);
    } catch (err) {
      const parseErr = {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: `Parse error: ${err.message}` },
      };
      output.write(`${JSON.stringify(parseErr)}\n`);
      return;
    }

    try {
      const response = await forwardJsonRpc({ endpoint, apiKey, payload: msg });
      if (response !== null) {
        output.write(`${JSON.stringify(response)}\n`);
      }
    } catch (err) {
      errorOut.write(`[edgesim-mcp] transport error: ${err.message}\n`);
      if (msg && msg.id !== undefined) {
        output.write(
          `${JSON.stringify({
            jsonrpc: "2.0",
            id: msg.id,
            error: { code: -32001, message: `Upstream error: ${err.message}` },
          })}\n`,
        );
      }
    }
  });

  rl.on("close", () => {
    process.exitCode = 0;
  });

  return rl;
}
