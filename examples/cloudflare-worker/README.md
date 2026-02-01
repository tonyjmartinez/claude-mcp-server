# MCP Server on Cloudflare Workers

Deploy your MCP server for **FREE** with Cloudflare Workers!

## Free Tier Includes
- 100,000 requests per day
- Global edge deployment (fast everywhere)
- Custom `*.workers.dev` subdomain
- Durable Objects for state (optional)

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Login to Cloudflare
```bash
npx wrangler login
```

### 3. Deploy
```bash
npm run deploy
```

Your server will be live at: `https://my-mcp-server.<your-subdomain>.workers.dev`

## Connect to Your Server

### Using Claude Desktop
Add to your `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "my-cloudflare-server": {
      "command": "npx",
      "args": ["mcp-remote", "https://my-mcp-server.<your-subdomain>.workers.dev/sse"]
    }
  }
}
```

### Using MCP Inspector
```bash
npx @anthropic-ai/mcp-inspector https://my-mcp-server.<your-subdomain>.workers.dev/sse
```

## Local Development

```bash
npm run dev
```

This starts a local server at `http://localhost:8787`

## Adding More Tools

Edit `src/index.ts` and add tools to the `TOOLS` object:

```typescript
const TOOLS = {
  my_new_tool: {
    description: "What this tool does",
    parameters: {
      type: "object",
      properties: {
        param1: { type: "string", description: "..." },
      },
      required: ["param1"],
    },
    handler: async ({ param1 }) => ({
      content: [{ type: "text", text: `Result: ${param1}` }],
    }),
  },
  // ... existing tools
};
```

## Cost Analysis

| Usage Level | Monthly Cost |
|-------------|--------------|
| < 100k req/day | **$0 (FREE)** |
| 100k-1M req/day | ~$5/month |
| 1M+ req/day | Usage-based |

For most personal projects and small APIs, you'll stay within the free tier forever!
