import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { KodallApiError } from "../clients/kodall/kodall.errors.js";
import type { KodallService } from "../clients/kodall/kodall.service.js";

export function registerKodallUpdateRecordTool(server: McpServer, KodallService: KodallService) {
    server.registerTool(
        "kodall_update_record",
        {
            description: "Update a record for any entity. Call kodall endpoint /rest/entity/${entityName}/${key} with POST method. In the body you should put the values for the properties you want to update.",
            inputSchema: z.object({
                entityName: z.string().describe("Entity name in text format."),
                key: z.int().describe("The key/id of the record you want to update"),
                payload: z.string().describe("The payload with the properties and values you want to complete for the entity.")
            }),
        },
        async ({ entityName, key, payload }) => {
            try {
                const result = await KodallService.updateRecord(entityName, key, payload);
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