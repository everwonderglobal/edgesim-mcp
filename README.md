# @edgesim.io/mcp — Official EdgeSIM Model Context Protocol (MCP) Bridge

Connect any MCP-compatible AI assistant (Claude Desktop, Cursor, Windsurf, Cline, ChatGPT, or custom agents) to **EdgeSIM** (`https://edgesim.io`) for autonomous global travel eSIM discovery, comparison, dynamic quoting, headless B2B ordering, and 15-day unredeemed automatic refunds across 150+ countries.

Operated by **EverWonder Global Limited**.

## Remote Streamable HTTP Endpoint (Zero Install)

If your MCP client supports Remote Streamable HTTP (`2026-07-28`), connect directly with no local process:

```text
https://edgesim.io/mcp
```

## Quick Start via `npx` (`stdio` Bridge)

For desktop clients requiring a local `stdio` server (such as Claude Desktop or Cursor), add the following configuration:

```json
{
  "mcpServers": {
    "edgesim": {
      "command": "npx",
      "args": ["-y", "@edgesim.io/mcp"]
    }
  }
}
```

### Optional B2B Prepaid Wallet Configuration

For autonomous headless B2B ordering via `create_esim_order`, pass your partner API key:

```json
{
  "mcpServers": {
    "edgesim": {
      "command": "npx",
      "args": ["-y", "@edgesim.io/mcp"],
      "env": {
        "EDGESIM_B2B_API_KEY": "esk_b2b_your_partner_key"
      }
    }
  }
}
```

## Available MCP Tools

| Tool | Description | Auth Required |
| :--- | :--- | :--- |
| `search_esim` | Search 2,885+ in-stock travel eSIM plans across 150+ countries by destination, trip days, data type, China no-VPN access, or max USD price. | None |
| `compare_esim` | Compare top plans for a destination (or up to 5 SKUs) and automatically generate 15-minute dynamic USD offers with hidden single-use Stripe Coupons. | None |
| `get_esim_quote` | Lock a 15-minute USD price quote and instant one-click Checkout link (`https://edgesim.io/checkout/instant?token=...`). | None |
| `create_esim_order` | Headless B2B prepaid wallet ordering returning immediate serial/eSIM credentials. **Requires unique `idempotency_key`**. | B2B API Key |
| `get_order_status` | Passwordless lookup of serials, QR code, iOS 17.4+ one-click install URL, and SM-DP+ code using `customer_email` + `order_id` (or ICCID). | Customer Email |
| `request_esim_refund` | Enforces EdgeSIM's strict 15-day unredeemed auto-refund rule (auto-voids & refunds <= 15 days & `UNREDEEMED`; non-refundable after 15 days regardless of redemption). | Customer Email |

## Key Platform Rules

- **Currency**: Multi-currency checkout via Stripe (base pricing in USD).
- **Daily Reset**: Daily high-speed allowances reset at `00:00 UTC+8`.
- **Real-Name KYC**: Required **only** when connecting inside Taiwan or Hong Kong (never required in China, Macao, or other destinations).
- **China No-VPN**: China plans route via international gateways for direct access to Google, WhatsApp, LINE, and Instagram without a VPN.
- **15-Day Refund Policy**: 100% automatic full online refund within 15 days of purchase if `UNREDEEMED`. Orders older than 15 days are strictly non-refundable regardless of redemption or usage.

## License

MIT &copy; EverWonder Global Limited
