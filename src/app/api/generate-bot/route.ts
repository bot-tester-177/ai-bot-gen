import { NextResponse } from "next/server";
import { generateBotBlueprint } from "@/lib/openai";

interface GenerateBotRequest {
  botType?: unknown;
  goal?: unknown;
}

function asNonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export async function POST(request: Request) {
  let body: GenerateBotRequest;

  try {
    body = (await request.json()) as GenerateBotRequest;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const botType = asNonEmptyString(body.botType);
  const goal = asNonEmptyString(body.goal);

  if (!botType || !goal) {
    return NextResponse.json(
      { error: "Both botType and goal are required" },
      { status: 400 }
    );
  }

  try {
    const blueprint = await generateBotBlueprint({ botType, goal });

    return NextResponse.json({ blueprint }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to generate bot blueprint";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}