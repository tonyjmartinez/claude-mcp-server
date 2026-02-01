/**
 * MCP Server on Cloudflare Workers
 *
 * Deploy for FREE with 100,000 requests/day!
 *
 * Quick deploy:
 *   npm install
 *   npm run deploy
 *
 * Your server will be at: https://my-mcp-server.<account>.workers.dev/sse
 */

import { McpAgent } from "agents/mcp";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

// Define your tools
const TOOLS = {
  greet: {
    description: "Greet someone by name",
    parameters: {
      type: "object",
      properties: {
        name: { type: "string", description: "Name to greet" },
      },
      required: ["name"],
    },
    handler: async ({ name }: { name: string }) => ({
      content: [{ type: "text" as const, text: `Hello, ${name}!` }],
    }),
  },

  get_time: {
    description: "Get the current UTC time",
    parameters: { type: "object", properties: {} },
    handler: async () => ({
      content: [
        { type: "text" as const, text: `UTC Time: ${new Date().toISOString()}` },
      ],
    }),
  },

  calculate: {
    description: "Perform basic math operations",
    parameters: {
      type: "object",
      properties: {
        operation: {
          type: "string",
          enum: ["add", "subtract", "multiply", "divide"],
        },
        a: { type: "number" },
        b: { type: "number" },
      },
      required: ["operation", "a", "b"],
    },
    handler: async ({
      operation,
      a,
      b,
    }: {
      operation: string;
      a: number;
      b: number;
    }) => {
      const ops: Record<string, (a: number, b: number) => number> = {
        add: (a, b) => a + b,
        subtract: (a, b) => a - b,
        multiply: (a, b) => a * b,
        divide: (a, b) => a / b,
      };

      if (operation === "divide" && b === 0) {
        return {
          content: [{ type: "text" as const, text: "Error: Division by zero" }],
          isError: true,
        };
      }

      const result = ops[operation](a, b);
      return {
        content: [{ type: "text" as const, text: `Result: ${result}` }],
      };
    },
  },
};

// MCP Agent class for Cloudflare Workers
export class MyMcpAgent extends McpAgent {
  server = new McpServer({
    name: "cloudflare-mcp-server",
    version: "1.0.0",
  });

  async init() {
    // Register all tools
    for (const [name, tool] of Object.entries(TOOLS)) {
      this.server.tool(name, tool.description, tool.parameters, tool.handler);
    }
  }
}

// Export the worker
export default {
  async fetch(request: Request, env: any, ctx: any): Promise<Response> {
    const url = new URL(request.url);

    // Health check endpoint
    if (url.pathname === "/health") {
      return new Response("OK", { status: 200 });
    }

    // SSE endpoint for MCP
    if (url.pathname === "/sse") {
      const agent = new MyMcpAgent();
      await agent.init();
      return agent.handleSSE(request);
    }

    // Default response with instructions
    return new Response(
      JSON.stringify({
        name: "MCP Server on Cloudflare Workers",
        status: "running",
        endpoints: {
          sse: "/sse - Connect MCP clients here",
          health: "/health - Health check",
        },
        connect: `Use mcp-remote to connect: npx mcp-remote ${url.origin}/sse`,
      }),
      {
        headers: { "Content-Type": "application/json" },
      }
    );
  },
};
