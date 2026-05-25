export async function POST(req) {
  try {
    const body = await req.json();
    const { keyword } = body;

    const prompt = `
Generate:
1. SEO Title
2. Meta Description
3. 5 FAQs

Keyword: ${keyword}
`;

    const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    }),
  }
);

    const data = await response.json();

    console.log("FULL RESPONSE:", JSON.stringify(data, null, 2));

    if (data.error) {
      return Response.json({
        result: data.error.message,
      });
    }

    const result =
      data.candidates?.[0]?.content?.parts?.[0]?.text;

    return Response.json({
      result: result || "No response generated.",
    });
  } catch (error) {
    console.log("SERVER ERROR:", error);

    return Response.json({
      result: "Something went wrong.",
    });
  }
}