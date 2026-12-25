import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { KodallApiError } from "../clients/kodall/kodall.errors.js";
import type { KodallService } from "../clients/kodall/kodall.service.js";

export function registerKodallGetRecordTool(server: McpServer, KodallService: KodallService) {
    server.registerTool(
        "kodall_get_record",
        {
            description: "Get info about a record for any entity. Call kodall endpoint /rest/entity/${entityName}/${key}.",
            inputSchema: z.object({
                entityName: z.string().describe("Entity name in text format."),
                key: z.int().describe("Entity key/id in integer format."),
            }),
        },
        async ({ entityName, key }) => {
            try {
                const result = await KodallService.getRecord(entityName, key);
                return {
                    content: [{ type: "text", text: JSON.stringify(result, null, 2) }]
                }
            }
            catch (err) {
                if (err instanceof KodallApiError){
                    const details = 
                        typeof err.payload === "string"
                        ? err.payload
                        : JSON.stringify(err.payload, null, 2);

                    return {
                        isError: true,
                        content: [{ type: "text", text: `${err.message} (status ${err.status}):\n${details}`}]
                    };
                }
                throw err;
            }
        }
    );
}