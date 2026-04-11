import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export interface AnalyzeRequest {
  tools: string[];
  context?: string;
}

export interface AnalyzeResponse {
  score: number;
  label: "Resilient" | "At Risk" | "House of Cards";
  risks: string[];
  migrationPath: string[];
}

function formatProviderError(error: unknown): { status: number; message: string } {
  const message = error instanceof Error ? error.message : String(error ?? "");
  const lower = message.toLowerCase();

  if (lower.includes("credit balance is too low") || lower.includes("billing")) {
    return {
      status: 503,
      message:
        "Analysis is temporarily unavailable because the AI provider account needs billing attention. Please try again later.",
    };
  }

  if (lower.includes("api key") || lower.includes("authentication") || lower.includes("unauthorized")) {
    return {
      status: 503,
      message:
        "Analysis is temporarily unavailable because the AI provider is not configured correctly.",
    };
  }

  return {
    status: 500,
    message: "Failed to analyze stack. Please try again.",
  };
}

export async function POST(request: NextRequest) {
  try {
    const body: AnalyzeRequest = await request.json();

    if (!body.tools || body.tools.length === 0) {
      return NextResponse.json(
        { error: "At least one tool is required" },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "Analysis service is not configured" },
        { status: 503 }
      );
    }

    const toolsList = body.tools.join(", ");
    const contextText = body.context?.trim() || "Not provided";

    const prompt = `You are an integration architecture expert. Analyze this automation stack and produce a health report.

Tools: ${toolsList}
Context: ${contextText}

Return a JSON object with exactly this structure:
{
  "score": <number 0-100 where 100 = most fragile>,
  "label": <"Resilient" | "At Risk" | "House of Cards">,
  "risks": [<array of 3-5 specific risk strings>],
  "migrationPath": [<array of 3-5 actionable recommendation strings>]
}

Score guide:
- 0-40: Resilient (well-structured, low fragility)
- 41-70: At Risk (some fragility, needs attention)
- 71-100: House of Cards (highly fragile, urgent action needed)

Be specific to the actual tools mentioned. No generic advice.
Return only valid JSON.`;

    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const responseText =
      message.content[0].type === "text" ? message.content[0].text : "";

    // Strip markdown code fences if present
    const jsonText = responseText
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();

    const result: AnalyzeResponse = JSON.parse(jsonText);

    // Validate the response shape
    if (
      typeof result.score !== "number" ||
      !result.label ||
      !Array.isArray(result.risks) ||
      !Array.isArray(result.migrationPath)
    ) {
      throw new Error("Invalid response shape from AI");
    }

    return NextResponse.json(result, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  } catch (error) {
    console.error("Analysis error:", error);
    const formatted = formatProviderError(error);
    return NextResponse.json(
      {
        error: formatted.message,
      },
      { status: formatted.status }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
