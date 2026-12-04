
import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";

function createServer() {
  const server = new McpServer({
    name: "instagram-ai-automation",
    version: "1.0.0"
  });

  server.registerTool(
    "check_status",
    {
      description: "Check server status",
      inputSchema: {}
    },
    async () => ({
      content: [
        {
          type: "text",
          text: "MCP Server is running successfully!"
        }
      ]
    })
  );

  return server;
}

export default {
  fetch(request, env, ctx) {
    return createMcpHandler(createServer())(
      request,
      env,
      ctx
    );
  }
};
