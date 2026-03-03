export type BotStatus = "draft" | "active" | "archived";

export interface BotTemplate {
  id: string;
  name: string;
  description: string;
  systemPrompt: string;
}

export interface BotDefinition {
  id: string;
  name: string;
  status: BotStatus;
  templateId: string;
  createdAt: string;
}
