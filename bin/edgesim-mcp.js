#!/usr/bin/env node
import { startStdioBridge } from "../src/bridge.js";

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  process.stderr.write(
    [
      "EdgeSIM MCP Bridge (@edgesim.io/mcp)",
      "",
      "Usage: npx @edgesim.io/mcp",
      "",
      "Environment Variables:",
      "  EDGESIM_MCP_URL      Override remote endpoint (default: https://edgesim.io/mcp)",
      "  EDGESIM_B2B_API_KEY  Optional B2B prepaid API key for headless create_esim_order",
      "",
    ].join("\n"),
  );
  process.exit(0);
}

startStdioBridge();
