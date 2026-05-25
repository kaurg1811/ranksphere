"use client";

import { useState } from "react";

export default function Home() {
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const generateSEO = async () => {
    if (!keyword) return;

    setLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ keyword }),
      });

      const data = await response.json();

      setResult(data.result);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-center mb-8">
          RankSphere AI SEO Generator
        </h1>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Enter keyword..."
            className="flex-1 border p-4 rounded-xl outline-none"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />

          <button
            onClick={generateSEO}
            className="bg-black text-white px-6 rounded-xl"
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>

        {result && (
          <div className="mt-10 whitespace-pre-wrap bg-gray-50 p-6 rounded-xl">
            {result}
          </div>
        )}
      </div>
    </main>
  );
}