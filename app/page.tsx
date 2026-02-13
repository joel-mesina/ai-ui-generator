"use client";
import { useState } from "react";
import Renderer from "../src/components/Renderer";
import { generateCodeFromSchema } from "../src/utils/generateCode";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [schema, setSchema] = useState<any[]>([]);
  const [code, setCode] = useState("");
  const [explanation, setExplanation] = useState("");

  async function generateUI() {
    const res = await fetch("/api/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    if (!res.ok) {
      alert("Planner API failed");
      return;
    }

    const data = await res.json();
    setSchema(data.plan.components);
    setExplanation(data.explanation || "");
    setCode(generateCodeFromSchema(data.plan.components));
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Left */}
      <div style={{ width: "25%", padding: "16px", borderRight: "1px solid #ddd" }}>
        <h2>🤖 AI Chat</h2>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={6}
          style={{ width: "100%" }}
          placeholder="Describe your UI..."
        />
        <button onClick={generateUI}>Generate UI</button>
      </div>

      {/* Middle */}
      <div style={{ width: "35%", padding: "16px", borderRight: "1px solid #ddd" }}>
        <h2>🧩 Generated Code</h2>
        <textarea
          value={code}
          readOnly
          rows={20}
          style={{ width: "100%", fontFamily: "monospace" }}
        />
        <p><b>From Planner:</b> {explanation}</p>
      </div>

      {/* Right */}
      <div style={{ width: "40%", padding: "16px" }}>
        <h2>👀 Live Preview</h2>
        <Renderer schema={schema} />
      </div>
    </div>
  );
}
