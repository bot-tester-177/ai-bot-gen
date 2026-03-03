export interface BotBlueprint {
  name: string;
  description: string;
  systemPrompt: string;
  capabilities: string[];
  conversationStarters: string[];
  tone: string;
  guardrails: string[];
  successMetrics: string[];
}

export interface GenerateBotBlueprintInput {
  botType: string;
  goal: string;
}

const OPENAI_API_URL = "https://api.openai.com/v1/responses";
const DEFAULT_MODEL = process.env.OPENAI_MODEL ?? "gpt-5-mini";

function getOpenAIApiKey(): string {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("Missing OPENAI_API_KEY environment variable");
  }

  return apiKey;
}

function parseBlueprint(jsonText: string): BotBlueprint {
  const parsed = JSON.parse(jsonText) as Partial<BotBlueprint>;

  const toArray = (value: unknown): string[] => {
    if (!Array.isArray(value)) {
      return [];
    }

    return value
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean);
  };

  return {
    name: typeof parsed.name === "string" ? parsed.name.trim() : "",
    description:
      typeof parsed.description === "string" ? parsed.description.trim() : "",
    systemPrompt:
      typeof parsed.systemPrompt === "string" ? parsed.systemPrompt.trim() : "",
    capabilities: toArray(parsed.capabilities),
    conversationStarters: toArray(parsed.conversationStarters),
    tone: typeof parsed.tone === "string" ? parsed.tone.trim() : "",
    guardrails: toArray(parsed.guardrails),
    successMetrics: toArray(parsed.successMetrics),
  };
}

function extractResponseText(responseJson: unknown): string {
  if (!responseJson || typeof responseJson !== "object") {
    return "";
  }

  const jsonObject = responseJson as {
    output_text?: unknown;
    output?: Array<{ content?: Array<{ type?: string; text?: string }> }>;
    choices?: Array<{ message?: { content?: string } }>;
  };

  if (typeof jsonObject.output_text === "string") {
    return jsonObject.output_text;
  }

  const outputText = jsonObject.output
    ?.flatMap((item) => item.content ?? [])
    .filter((content) => content.type === "output_text" || content.type === "text")
    .map((content) => content.text ?? "")
    .join("\n")
    .trim();

  if (outputText) {
    return outputText;
  }

  return jsonObject.choices?.[0]?.message?.content?.trim() ?? "";
}

export async function generateBotBlueprint({
  botType,
  goal,
}: GenerateBotBlueprintInput): Promise<BotBlueprint> {
  const apiKey = getOpenAIApiKey();

  const prompt = [
    "Create a practical AI bot blueprint as JSON only.",
    `Bot type: ${botType}`,
    `Goal: ${goal}`,
    "Required JSON shape:",
    '{"name":"","description":"","systemPrompt":"","capabilities":[],"conversationStarters":[],"tone":"","guardrails":[],"successMetrics":[]}',
    "Return only valid JSON. No markdown and no extra keys.",
  ].join("\n");

  const response = await fetch(OPENAI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: DEFAULT_MODEL,
      input: prompt,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI API error (${response.status}): ${errorText}`);
  }

  const responseJson = (await response.json()) as unknown;
  const responseText = extractResponseText(responseJson);

  if (!responseText) {
    throw new Error("OpenAI returned an empty response");
  }

  const blueprint = parseBlueprint(responseText);

  if (!blueprint.name || !blueprint.systemPrompt) {
    throw new Error("OpenAI response did not contain a valid bot blueprint");
  }

  return blueprint;
}
