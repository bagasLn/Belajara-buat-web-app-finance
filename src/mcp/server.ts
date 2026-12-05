import { McpServer } from "@modelcontextprotocol/sdk/server/mcp";
import { registerTools } from "./tools";
import { registerPrompts } from "./prompts";
import { registerResources } from "./resources";

export function createMcpServer(): McpServer {
  const server = new McpServer({
    name: "Financial-app-mcp",
    version: "1.0.0",
  });

  registerTools(server);
  registerResources(server);
  registerPrompts(server);

  return server;
}
