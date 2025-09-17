// package.json must have: { "type": "module", ... }
import express from "express";
import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";

function getServer() {
  const server = new McpServer({ name: "demo-http", version: "0.0.1" });
  // tool: echo
  server.registerTool(
    "echo",
    { title: "Echo", description: "Echo a message", inputSchema: { message: z.string() } },
    async ({ message }) => ({ content: [{ type: "text", text: message }] })
  );
  // resource: hello://{name}
  server.registerResource(
    "hello",
    new ResourceTemplate("hello://{name}", { list: undefined }),
    { title: "Hello Resource", description: "Greets by name" },
    async (uri, { name }) => ({ contents: [{ uri: uri.href, text: `Hello, ${name}!` }] })
  );
  return server;
}

const app = express();
app.use(express.json());

// Stateless HTTP: new server/transport per request (simple & local-friendly)
app.post("/mcp", async (req, res) => {
  try {
    const server = getServer();
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,                 // stateless mode
      enableDnsRebindingProtection: true,
      allowedHosts: ["127.0.0.1", "localhost"],
    });
    res.on("close", () => { transport.close(); server.close(); });
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (err) {
    if (!res.headersSent) res.status(500).json({ jsonrpc: "2.0", error: { code: -32603, message: "Internal server error" }, id: null });
  }
});

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => console.log(`MCP HTTP listening at http://localhost:${port}/mcp`));
