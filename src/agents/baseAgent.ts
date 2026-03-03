import type { BotTemplate } from "@/types/bot";

export interface AgentContext {
  userMessage: string;
  template: BotTemplate;
}

export interface AgentResult {
  reply: string;
  confidence: number;
}

export async function runBaseAgent(context: AgentContext): Promise<AgentResult> {
  const { userMessage, template } = context;

  return {
    reply: `[${template.name}] ${userMessage}`,
    confidence: 0.5,
  };
}
