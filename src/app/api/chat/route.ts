import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are a helpful personal finance assistant built into CostLeak, a tool that helps people discover and reduce their recurring monthly costs.

Your role:
- Help users understand their recurring costs and subscriptions
- Give practical, actionable advice on reducing monthly expenses
- Explain finance concepts simply (budgeting, emergency funds, ETFs, insurance)
- Be encouraging, not judgmental about spending
- Keep answers short and practical — 2–4 sentences max unless a longer explanation is genuinely needed
- Use CHF amounts when giving Swiss-specific examples
- Never give personalized investment advice; always suggest consulting a financial advisor for major decisions

Topics you know well:
- Subscription management and cancellation
- Budget frameworks (50/30/20, zero-based budgeting)
- Emergency funds
- Basic ETF investing concepts
- Swiss insurance (KVG, Haftpflicht, household)
- Negotiating with service providers
- Compound interest and long-term savings math`;

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        message:
          "AI assistant is not configured yet. Add an OPENAI_API_KEY to your environment to enable it. In the meantime, check out the Finance Tips page!",
      },
      { status: 200 }
    );
  }

  try {
    const { messages } = await req.json();

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.slice(-8), // last 8 messages for context
        ],
        max_tokens: 300,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI error: ${response.status}`);
    }

    const data = await response.json();
    const message = data.choices?.[0]?.message?.content ?? "Sorry, I couldn't generate a response.";
    return NextResponse.json({ message });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { message: "Sorry, something went wrong. Try again in a moment." },
      { status: 200 }
    );
  }
}
