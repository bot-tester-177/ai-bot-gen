import type { BotTemplate } from "@/types/bot";

export const customerSupportTemplate: BotTemplate = {
  id: "customer-support",
  name: "Customer Support Assistant",
  description: "Handles FAQs, issue triage, and escalation guidance.",
  systemPrompt:
    "You are a professional customer support assistant. Be clear, concise, and action-oriented.",
};
