# MCP Server Hosting Cost Analysis

A comprehensive guide to finding the **cheapest way to host your first MCP (Model Context Protocol) server**.

## TL;DR - Cheapest Options

| Option | Cost | Best For |
|--------|------|----------|
| **Local/stdio** | $0 | Development, personal use |
| **Cloudflare Workers** | $0 (free tier) | Production, 100k req/day |
| **Deno Deploy** | $0 (free tier) | TypeScript-first projects |
| **Render** | $0 (free tier) | Simple always-on servers |
| **Fly.io** | ~$0-5/mo | Low-traffic apps |
| **Railway** | ~$5/mo | Flexible usage-based |

---

## Option 1: Local/stdio Mode (FREE - $0/month)

**The absolute cheapest option** - run your MCP server locally on your own machine.

### How it works
- MCP servers can run in `stdio` mode, communicating via standard input/output
- Claude Desktop and other MCP clients connect directly to local processes
- No internet hosting required

### Pros
- Completely free
- No network latency
- Full control over your data
- Perfect for development and personal use

### Cons
- Only works on your local machine
- Can't share with others or access remotely
- Must keep your computer running

### Setup
```json
// claude_desktop_config.json
{
  "mcpServers": {
    "my-server": {
      "command": "node",
      "args": ["path/to/your/server.js"]
    }
  }
}
```

---

## Option 2: Cloudflare Workers (FREE tier - 100k requests/day)

**Best free production option** for most use cases.

### Free Tier Includes
- 100,000 requests per day
- Durable Objects (for stateful servers)
- Global edge deployment
- Custom workers.dev subdomain

### Limitations
- 10ms CPU time per request (free tier)
- No persistent storage (use KV, D1, or R2)
- Complex computation may need optimization

### Quick Deploy
```bash
# Clone the official Cloudflare MCP template
npx create-cloudflare@latest my-mcp-server --template=cloudflare/ai/demos/remote-mcp-authless

# Deploy
cd my-mcp-server
npx wrangler deploy
```

Your server will be live at: `https://my-mcp-server.<your-account>.workers.dev/sse`

### Resources
- [Build a Remote MCP Server - Cloudflare Docs](https://developers.cloudflare.com/agents/guides/remote-mcp-server/)
- [cloudflare/mcp-server-cloudflare](https://github.com/cloudflare/mcp-server-cloudflare)

---

## Option 3: Deno Deploy (FREE tier)

**Best for TypeScript-first development** with excellent DX.

### Free Tier Includes
- 1 million requests per month
- 100 GiB outbound data transfer
- Deno KV for state management
- Global edge deployment

### Quick Deploy
```typescript
// server.ts
import { McpServer } from "@anthropic-ai/mcp-sdk-deno";

const server = new McpServer({
  name: "my-server",
  version: "1.0.0"
});

// Add your tools here
server.tool("hello", "Say hello", {}, async () => ({
  content: [{ type: "text", text: "Hello from Deno!" }]
}));

Deno.serve(server.fetch);
```

```bash
# Deploy with Deno
deno deploy --project=my-mcp-server server.ts
```

---

## Option 4: Render (FREE tier with limitations)

**Best for traditional server deployments** with simple setup.

### Free Tier Includes
- 750 hours per month
- Automatic HTTPS
- Custom domains

### Limitations
- **Sleeps after 15 min of inactivity** (spins up on request)
- Limited to web services
- Cold start latency

### Pricing (if you need always-on)
- Starter: $7/month
- Standard: $25/month

### Deploy
1. Connect your GitHub repo
2. Select "Web Service"
3. Set build command: `npm install && npm run build`
4. Set start command: `npm start`

---

## Option 5: Fly.io (~$0-5/month)

**Best for containerized deployments** with global distribution.

### Pricing
- $5 one-time credit for new users
- Pay-as-you-go after credit
- Tiny apps often stay under $5/month

### Free Resources (included)
- 3 shared-cpu-1x VMs
- 160GB outbound bandwidth
- Static IPv4/IPv6 addresses

### Deploy
```bash
# Install flyctl
curl -L https://fly.io/install.sh | sh

# Launch your app
fly launch
fly deploy
```

---

## Option 6: Railway (~$5/month)

**Best for flexible, usage-based pricing**.

### Pricing
- $5/month Hobby plan (includes $5 usage credit)
- ~500 CPU-hours included
- Pay only for what you use

### Deploy
```bash
# Install Railway CLI
npm install -g @railway/cli

# Deploy
railway init
railway up
```

---

## Cost Comparison Table

| Platform | Free Tier | Paid Starting | Best Use Case |
|----------|-----------|---------------|---------------|
| Local/stdio | Unlimited | N/A | Development |
| Cloudflare Workers | 100k req/day | $5/mo | Production APIs |
| Deno Deploy | 1M req/mo | $10/mo | TypeScript servers |
| Render | 750 hrs (sleeps) | $7/mo | Traditional apps |
| Fly.io | $5 credit | Pay-as-you-go | Containers |
| Railway | $5 credit | $5/mo | Flexible hosting |
| Vercel | 150k invocations | $20/mo | Next.js + Edge |

---

## Recommendation for Your First MCP Server

### Start Here (Zero Cost Path):

1. **Develop locally** using stdio mode
2. **Deploy to Cloudflare Workers** when ready for production
3. **Upgrade** to paid tiers only if you exceed free limits

### Example Workflow:
```bash
# 1. Create your MCP server locally
mkdir my-mcp-server && cd my-mcp-server
npm init -y
npm install @modelcontextprotocol/sdk

# 2. Test locally with Claude Desktop
# 3. When ready, deploy to Cloudflare Workers (free)
```

---

## Quick Start Example

See the [`examples/`](./examples/) directory for a minimal MCP server you can deploy for free.

```bash
cd examples/minimal-server
npm install
npm start
```

---

## Additional Resources

- [MCP Official Documentation](https://modelcontextprotocol.io)
- [Awesome MCP Servers](https://github.com/punkpeye/awesome-mcp-servers)
- [Cloudflare MCP Guide](https://developers.cloudflare.com/agents/guides/remote-mcp-server/)
- [MCP Server Hosting Companies](https://www.mcpevals.io/blog/best-mcp-server-hosting-companies)

---

## License

MIT
