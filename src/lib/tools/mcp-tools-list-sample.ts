export const MCP_TOOLS_LIST_SAMPLES = [
  JSON.stringify({
    jsonrpc: "2.0",
    id: "example-list",
    result: {
      tools: [
        { name: "find_planet", inputSchema: { type: "object", required: ["query"] } },
        { name: "list_moons", inputSchema: { type: "object" } },
      ],
      nextCursor: "example-next-page",
    },
  }, null, 2),
  JSON.stringify({
    tools: [
      { name: "find_planet", inputSchema: { type: "object", required: ["query", "sector"] } },
      { name: "read_star_chart", inputSchema: { type: "object", required: [] } },
    ],
  }, null, 2),
] as const;
