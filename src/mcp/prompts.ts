import { McpServer } from "@modelcontextprotocol/sdk/server/mcp";
import z from "zod";

export function registerPrompts(server: McpServer) {
  server.registerPrompt(
    "Financia-health-check",
    {
      description:
        "Audit the user financial condiiton, review recent transactions, and provide actionable budgeting advice",
      argsSchema: {
        focus: z
          .string()
          .optional()
          .describe(
            "spesific focus area (e.g. food spending, savings goal, entertaiment)",
          ),
      },
    },
    ({ focus }) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `please aduit my financial condition in financial
First, call \`get_balance_summary\` to inspect my total income, expense and savings.
Next, call \`list_transactions\` to review my latest 15 transcations.
${
  focus
    ? `Focus particularly on: ${focus}`
    : `Look for spending patterns, anomalies, and potential cost savings.
Provide a structured, encouraging summary with 3 actionable tips.`
}
            `,
          },
        },
      ],
    }),
  );
}
