import { McpServer } from "@modelcontextprotocol/server";
import { registerAllTools, type ServerDeps } from "./tools/index.js";

export function createServer(deps: ServerDeps): McpServer {
    const server = new McpServer({
        name: "kodall-mcp",
        version: "1.0.0",
    });

    registerAllTools(server, deps);
    return server;
}
