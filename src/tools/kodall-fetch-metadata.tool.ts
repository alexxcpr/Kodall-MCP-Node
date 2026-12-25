import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { KodallApiError } from "../clients/kodall/kodall.errors.js";
import type { KodallService } from "../clients/kodall/kodall.service.js";

export function registerKodallFetchMetadataTool(server: McpServer, KodallService: KodallService) {
    server.registerTool(
        "kodall_fetch_metadata",
        {
            description: "Execută un query FETCH către endpoint-ul /rest/metadata/fetch din Kodall.Primeste informatii despre proprietatile entitatilor din fetch",
            inputSchema: z.object({
                query: z.string().min(10).describe("Query fetch in format text."),
            }),
        },
        async ({ query }) => {
            try {
                const result = await KodallService.fetchMetadata(query);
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