import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { KodallApiError } from "../clients/kodall/kodall.errors.js";
import type { KodallService } from "../clients/kodall/kodall.service.js";

export function registerKodallDeleteRecordTool(server: McpServer, KodallService: KodallService) {
    server.registerTool(
        "kodall_delete_record",
        {
            description: "Delete a record for any entity. Call kodall endpoint /rest/entity/${entityName}/${key} with DELETE method.",
            inputSchema: z.object({
                entityName: z.string().describe("Entity name in text format."),
                key: z.int().describe("The key/id of the record you want to delete"),
            }),
        },
        async ({ entityName, key }) => {
            try {
                const result = await KodallService.deleteRecord(entityName, key);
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