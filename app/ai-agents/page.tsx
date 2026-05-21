"use client";

import { useState } from "react";

export default function AIAgentsPage() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAskAI = async () => {
    if (!prompt) return;

    setLoading(true);

    try {
      const res = await fetch("/api/ai-screening", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          resume: prompt,
        }),
      });

      const data = await res.json();

      console.log("dataaaaaaaaa",data)

      setResponse(data.result);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6">
        AI HR Assistant
      </h1>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <textarea
          placeholder="Paste resume or ask HR questions..."
          className="w-full h-40 rounded-xl bg-zinc-950 border border-zinc-800 p-4 outline-none"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        <button
          onClick={handleAskAI}
          className="mt-4 rounded-xl bg-indigo-600 px-6 py-3 font-semibold hover:bg-indigo-500 transition"
        >
          {loading ? "Analyzing..." : "Ask AI"}
        </button>

        {response && (
          <div className="mt-6 rounded-xl bg-zinc-950 p-4 border border-zinc-800 whitespace-pre-wrap">
            {response}
          </div>
        )}
      </div>
    </div>
  );
}