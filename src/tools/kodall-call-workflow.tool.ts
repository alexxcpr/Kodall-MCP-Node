import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { KodallApiError } from "../clients/kodall/kodall.errors.js";
import type { KodallService } from "../clients/kodall/kodall.service.js";

export function registerKodallCallWorkflowTool(server: McpServer, KodallService: KodallService) {
    server.registerTool(
        "kodall_call_workflow",
        {
            description: "Execută un workflow către endpoint-ul /rest/workflow/${wfName}/${wfMethod} din Kodall.",
            inputSchema: z.object({
                wfName: z.string().min(3).describe("The workflow name."),
                wfMethod: z.string().min(3).describe("The workflow method/function that is being called."),
                payload: z.string().optional().describe("The payload/arguments of the function in string format but JSON structured."),
            }),
        },
        async ({ wfName, wfMethod, payload }) => {
            try {
                const result = await KodallService.callWorkflow(wfName, wfMethod, payload ? payload : null);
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