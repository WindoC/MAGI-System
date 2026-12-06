import { z } from "zod";

export const agentOutputSchema = z.object({
  agent: z.enum(["melchior", "balthasar", "casper"]),
  decision: z.enum(["yes", "no"]),
  confidence: z.number().min(0).max(1),
  shared_explanation: z.string().trim().catch(""),
  objections_to_others: z.record(z.string(), z.string()).catch({}),
  persuasion_message: z.string().catch(""),
  what_would_change_my_mind: z.string().catch(""),
  tool_requests: z.array(
    z.object({
      tool: z.literal("internet_search"),
      query: z.string().trim().min(1)
    })
  ).default([])
});
