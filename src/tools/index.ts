import type { McpServer } from "@modelcontextprotocol/server";
import type { KodallService } from "../clients/kodall/kodall.service.js";
import { registerKodallFetchTool } from "./kodall-fetch.tool.js";

export interface ServerDeps {
    kodallService: KodallService;
}

export function registerAllTools(server: McpServer, deps: ServerDeps){
    registerKodallFetchTool(server, deps.kodallService);
}