import type { McpServer } from "@modelcontextprotocol/server";
import { KodallService } from "../clients/kodall/kodall.service.js";
import { registerKodallFetchTool } from "./kodall-fetch.tool.js";
import { registerKodallFetchMetadataTool } from "./kodall-fetch-metadata.tool.js";
import { registerKodallCallWorkflowTool } from "./kodall-call-workflow.tool.js";
import { registerKodallGetRecordTool } from "./kodall-get-record.tool.js";
import { registerKodallCreateRecordTool } from "./kodall-create-record.tool.js";
import { registerKodallUpdateRecordTool } from "./kodall-update-record.tool.js";
import { registerKodallDeleteRecordTool } from "./kodall-delete-record.tool.js";

export interface ServerDeps {
    kodallService: KodallService;
}

export function registerAllTools(server: McpServer, deps: ServerDeps){
    registerKodallFetchTool(server, deps.kodallService);
    registerKodallFetchMetadataTool(server, deps.kodallService);
    registerKodallCallWorkflowTool(server, deps.kodallService);
    registerKodallGetRecordTool(server, deps.kodallService);
    registerKodallCreateRecordTool(server, deps.kodallService);
    registerKodallUpdateRecordTool(server, deps.kodallService);
    registerKodallDeleteRecordTool(server, deps.kodallService);
}