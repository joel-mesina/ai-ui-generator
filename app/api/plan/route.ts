import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

const PLANNER_PROMPT = `
You are a UI planner. Convert user intent into a JSON UI plan.

Rules:
- Use only: Navbar, Sidebar, Card, Button, Input, Modal
- Do not invent new components
- Output JSON only in this exact format:
{
  "components": [
    { "type": "Navbar", "props": { "title": "..." } },
    { "type": "Card", "props": { "title": "...", "content": "..." } },
    { "type": "Button", "props": { "label": "..." } }
  ],
  "explanation": "..."
}
`;

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: "GROQ_API_KEY is missing on server" }, { status: 500 });
    }

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        { role: "system", content: PLANNER_PROMPT },
        { role: "user", content: prompt },
      ],
    });

    const text = completion.choices[0].message.content || "{}";
    const plan = JSON.parse(text);

    const ALLOWED = ["Navbar", "Sidebar", "Card", "Button", "Input", "Modal"];
    if (!plan.components?.every((c: any) => ALLOWED.includes(c.type))) {
      return NextResponse.json({ error: "Invalid component in plan" }, { status: 400 });
    }

    return NextResponse.json({ plan });
  } catch (err) {
    console.error("Planner API error:", err);
    return NextResponse.json({ error: "Planner failed" }, { status: 500 });
  }
}
