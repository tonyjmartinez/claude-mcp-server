#!/usr/bin/env node

/**
 * Minimal MCP Server Example
 *
 * This is a simple MCP server that demonstrates the basics.
 * Deploy it for FREE using:
 * - Local stdio mode (with Claude Desktop)
 * - Cloudflare Workers (100k requests/day free)
 * - Deno Deploy (1M requests/month free)
 *
 * Usage:
 *   npm install
 *   npm start
 */

import { McpServer, StdioServerTransport } from "@modelcontextprotocol/sdk/server/index.js";

// Create the MCP server
const server = new McpServer({
  name: "minimal-server",
  version: "1.0.0",
});

// Register a simple tool
server.tool(
  "greet",
  "Greet someone by name",
  {
    name: {
      type: "string",
      description: "The name to greet",
    },
  },
  async ({ name }) => {
    return {
      content: [
        {
          type: "text",
          text: `Hello, ${name}! Welcome to MCP.`,
        },
      ],
    };
  }
);

// Register a tool to get current time
server.tool(
  "get_time",
  "Get the current date and time",
  {},
  async () => {
    const now = new Date();
    return {
      content: [
        {
          type: "text",
          text: `Current time: ${now.toISOString()}`,
        },
      ],
    };
  }
);

// Register a simple calculator tool
server.tool(
  "calculate",
  "Perform basic arithmetic",
  {
    operation: {
      type: "string",
      description: "The operation: add, subtract, multiply, divide",
      enum: ["add", "subtract", "multiply", "divide"],
    },
    a: {
      type: "number",
      description: "First number",
    },
    b: {
      type: "number",
      description: "Second number",
    },
  },
  async ({ operation, a, b }) => {
    let result;
    switch (operation) {
      case "add":
        result = a + b;
        break;
      case "subtract":
        result = a - b;
        break;
      case "multiply":
        result = a * b;
        break;
      case "divide":
        if (b === 0) {
          return {
            content: [{ type: "text", text: "Error: Cannot divide by zero" }],
            isError: true,
          };
        }
        result = a / b;
        break;
      default:
        return {
          content: [{ type: "text", text: `Unknown operation: ${operation}` }],
          isError: true,
        };
    }
    return {
      content: [
        {
          type: "text",
          text: `${a} ${operation} ${b} = ${result}`,
        },
      ],
    };
  }
);

// Start the server with stdio transport
const transport = new StdioServerTransport();
await server.connect(transport);

console.error("Minimal MCP Server running on stdio");
