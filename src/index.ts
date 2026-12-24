import { serveStdio } from "@modelcontextprotocol/server/stdio";
import config from "./config/config.js";
import { KodallClient } from "./clients/kodall/kodall.client.js";
import { KodallService } from "./clients/kodall/kodall.service.js";
import { createServer } from "./server.js"; 

serveStdio(() => {
    const client = new KodallClient({
        baseUrl: config.dmApiBase,
        apiKey: config.apiKey,
    });

    return createServer({
        kodallService: new KodallService(client)
    });
});

console.error("Kodall MCP server running on stdio")